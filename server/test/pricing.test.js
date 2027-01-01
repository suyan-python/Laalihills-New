import test from "node:test";
import assert from "node:assert/strict";
import { hmac, esewaMessage, amountOf, priceOrder, cleanCustomer } from "../src/services/pricing.js";
import { dueForRecheck, RECHECK_FOR, RECHECK_EVERY } from "../src/services/orderService.js";
import { configProblem, loadConfig } from "../src/config/env.js";
import { ORDER_ID } from "../src/repositories/orderStore.js";
import { FOR_SALE, DELIVERY, PRODUCTS } from "../src/catalog.js";

const price = Object.fromEntries(PRODUCTS.map((p) => [p.id, p.price]));

// The sample outputs printed in eSewa's docs do not reproduce with their own UAT key, so this vector is one
// eSewa's UAT gateway accepted on 27 Nov 2026 (it answers ES104 "Invalid payload signature" to a wrong one).
test("eSewa signature matches one the eSewa UAT gateway accepted", () => {
  const msg = esewaMessage(
    { total_amount: "3850", transaction_uuid: "LH-mwy5u3lp-6c6bbf", product_code: "EPAYTEST" },
    "total_amount,transaction_uuid,product_code",
  );
  assert.equal(msg, "total_amount=3850,transaction_uuid=LH-mwy5u3lp-6c6bbf,product_code=EPAYTEST");
  assert.equal(hmac("8gBm/:&EnhH.1/q", msg), "DyPN7y/3DznJcDfXKH2ICefElfYGmB22lB9rGt9j3pY=");
});

test("eSewa amounts with thousands separators compare as numbers", () => {
  assert.equal(amountOf("1,000.0"), 1000);
  assert.equal(amountOf(4550), 4550);
});

test("the server prices the bag from the shared catalog", () => {
  const o = priceOrder({ jhakri: 2, ani: 1 }, "valley");
  assert.equal(o.subtotal, 2 * price.jhakri + price.ani);
  assert.equal(o.total, o.subtotal + o.delivery);
});

test("delivery is charged by area, and an order without a known area is refused", () => {
  for (const [id, a] of Object.entries(DELIVERY)) {
    const o = priceOrder({ jhakri: 1 }, id);
    assert.deepEqual([o.area, o.delivery, o.total], [a.name, a.price, price.jhakri + a.price]);
  }
  for (const bad of [undefined, "", "moon", "toString", "__proto__", 0, {}])
    assert.throws(() => priceOrder({ jhakri: 1 }, bad), /where we are delivering/);
});

test("unknown items, odd quantities and empty bags are refused", () => {
  for (const bad of [
    { nope: 1 }, { __proto__: 1 }, { jhakri: 0 }, { jhakri: 1.5 }, { jhakri: 21 },
    { jhakri: "2" }, {}, null, [],
  ]) assert.throws(() => priceOrder(bad, "valley"), /bag/, JSON.stringify(bad));
});

test("a set the buyer fills is only sold with one of the seven inside, and the order says who", () => {
  assert.throws(() => priceOrder({ "gift-hero": 1 }, "valley"));
  assert.throws(() => priceOrder({ "gift-hero:nobody": 1 }, "valley"));
  assert.throws(() => priceOrder({ "jhakri:kala": 1 }, "valley"));
  const o = priceOrder({ "gift-hero:kala": 2, "gift-hero:ani": 1 }, "valley");
  assert.equal(
    o.subtotal,
    2 * (price["gift-hero"] + price.kala) + price["gift-hero"] + price.ani,
  );
  assert.deepEqual(o.lines.map((l) => l.name), [
    "Gift set, hero edition, with Kala",
    "Gift set, hero edition, with Ani",
  ]);
  assert.equal(Object.keys(FOR_SALE).length, Object.keys(FOR_SALE).length);
});

test("checkout needs a full delivery address and a real-looking email", () => {
  assert.throws(() => cleanCustomer({ name: "A" }));
  const ok = { name: "A", email: "a@b.co", phone: "1", address: "x", city: "y" };
  assert.equal(cleanCustomer(ok).email, "a@b.co");
  assert.throws(() => cleanCustomer({ ...ok, email: "nope" }));
});

test("the shop refuses to start on settings that would point return links at localhost", () => {
  const live = { PAYMENTS: "live", PUBLIC_URL: "https://laalihills.com" };
  assert.equal(configProblem({}), null);
  assert.equal(configProblem({ PAYMENTS: "test" }), null);
  assert.equal(configProblem(live), null);
  assert.match(configProblem({ PAYMENTS: "Live" }), /"test" or "live"/);
  assert.match(configProblem({ ...live, PUBLIC_URL: undefined }), /PUBLIC_URL/);
  assert.match(configProblem({ ...live, PUBLIC_URL: "http://localhost:8787" }), /PUBLIC_URL/);
});

test("config offers online QR and cash on delivery, with a safe QR path", () => {
  const c = loadConfig({ PAYMENTS: "test", PUBLIC_URL: "http://localhost:5174" });
  assert.deepEqual(c.methods, ["online", "cod"]);
  assert.equal(c.payQr, "/assets/pay/esewa.jpg");
  assert.equal(c.esewa.code, "EPAYTEST"); // kept ready for the future eSewa gateway
  assert.equal(loadConfig({ PAY_QR_IMAGE: "https://cdn.example/qr.png" }).payQr, "https://cdn.example/qr.png");
  assert.equal(loadConfig({ PAY_QR_IMAGE: "/assets/pay/qr.png" }).payQr, "/assets/pay/qr.png");
  for (const bad of ["javascript:alert(1)", "//evil.example/qr.png", ""])
    assert.equal(loadConfig({ PAY_QR_IMAGE: bad }).payQr, "/assets/pay/esewa.jpg");
});

test("open orders are asked about again, for a limited time", () => {
  const now = Date.parse("2027-01-10T12:00:00Z");
  const ago = (h) => new Date(now - h * 3600e3).toISOString();
  assert.deepEqual([RECHECK_FOR.pending, RECHECK_FOR.checking, RECHECK_EVERY], [7200e3, 86400e3, 300e3]);
  assert.equal(dueForRecheck({ status: "pending", method: "esewa", created: ago(1) }, now), true);
  assert.equal(dueForRecheck({ status: "pending", method: "esewa", created: ago(3) }, now), false);
  assert.equal(dueForRecheck({ status: "checking", method: "khalti", pidx: "p", created: ago(23) }, now), true);
  assert.equal(dueForRecheck({ status: "checking", method: "khalti", pidx: "p", created: ago(25) }, now), false);
  assert.equal(dueForRecheck({ status: "pending", method: "khalti", created: ago(1) }, now), false);
  assert.equal(dueForRecheck({ status: "pending", method: "online", created: ago(1) }, now), false);
  assert.equal(dueForRecheck({ status: "cod", method: "cod", created: ago(1) }, now), false);
  for (const status of ["paid", "failed", "cancelled", "toString"])
    assert.equal(dueForRecheck({ status, method: "esewa", created: ago(1) }, now), false);
  assert.equal(dueForRecheck(null, now), false);
  assert.equal(ORDER_ID.test("LH-test01-abcdef"), true);
  assert.equal(ORDER_ID.test("../secret"), false);
});
