import test from "node:test";
import assert from "node:assert/strict";
import { orderMails, createMailer } from "../src/services/emailService.js";
import { priceOrder } from "../src/services/pricing.js";
import { memoryOrderStore } from "../src/repositories/orderStore.js";
import { DELIVERY, PRODUCTS } from "../../../shared/catalog.js";

const jhakriPrice = PRODUCTS.find((p) => p.id === "jhakri").price;

const config = {
  mail: {
    on: true,
    key: "test-key",
    from: "Laali Hills <orders@example.com>",
    shop: "shop@example.com",
  },
};

const paid = (over = {}) => ({
  id: "LH-test00-abcdef",
  created: "2027-01-10T12:00:00Z",
  status: "paid",
  method: "esewa",
  ref: "R1",
  test: false,
  ...priceOrder({ jhakri: 2 }, "outside"),
  customer: {
    name: "Asha",
    email: "asha@example.com",
    phone: "98",
    address: "Lakeside 6",
    city: "Pokhara",
    country: "Nepal",
  },
  giftMessage: null,
  ...over,
});

test("a paid order writes to the buyer and to the shop, with the address and the full total", () => {
  const { buyer, shop } = orderMails(paid(), config);
  assert.deepEqual([buyer.to, buyer.reply_to], [["asha@example.com"], "shop@example.com"]);
  assert.deepEqual([shop.to, shop.reply_to], [["shop@example.com"], "asha@example.com"]);
  const total = (2 * jhakriPrice + DELIVERY.outside.price).toLocaleString("en-IN");
  for (const m of [buyer, shop])
    for (const part of ["2 × Jhakri", DELIVERY.outside.name, `Total paid: Rs ${total}`, "Lakeside 6", "Pokhara"])
      assert.ok(m.text.includes(part), part);
  assert.doesNotMatch(buyer.text, /gift/i);
  assert.match(orderMails(paid({ giftMessage: "For you" }), config).shop.text, /Message card: For you/);
  assert.match(orderMails(paid({ test: true }), config).shop.subject, /^TEST/);
});

test("emails that fail are tried again without a second copy, and never break the order", async () => {
  const log = console.error;
  console.error = () => {};
  const store = memoryOrderStore([paid()]);
  const sent = [];
  const makeMailer = (fetchImpl) => createMailer({ config, store, fetchImpl, logger: console });
  try {
    await makeMailer(async () => ({ ok: false, status: 500, text: async () => "down" }))(paid());
    assert.equal((await store.get(paid().id)).mailed, undefined);
    await makeMailer(async () => { throw new Error("no network"); })(paid());
    assert.equal((await store.get(paid().id)).mailed, undefined);
    await makeMailer(async (url, o) => {
      assert.equal(url, "https://api.resend.com/emails");
      sent.push(o.headers["Idempotency-Key"]);
      return { ok: true };
    })(await store.get(paid().id));
    assert.deepEqual(sent.sort(), [`${paid().id}-buyer`, `${paid().id}-shop`]);
    assert.deepEqual(
      [(await store.get(paid().id)).mailed, (await store.get(paid().id)).status],
      [true, "paid"],
    );
  } finally {
    console.error = log;
  }
});
