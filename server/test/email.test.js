import test from "node:test";
import assert from "node:assert/strict";
import { orderMails, createMailer } from "../src/services/emailService.js";
import { createOrderService } from "../src/services/orderService.js";
import { priceOrder } from "../src/services/pricing.js";
import { memoryOrderStore } from "../src/repositories/orderStore.js";
import { DELIVERY, PRODUCTS } from "../src/catalog.js";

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

test("a cash-on-delivery order tells the buyer what to pay at the door and the shop to collect it", () => {
  const order = paid({ status: "cod", method: "cod", ref: undefined, test: false });
  const { buyer, shop } = orderMails(order, config);
  const total = (2 * jhakriPrice + DELIVERY.outside.price).toLocaleString("en-IN");
  assert.ok(buyer.text.includes(`Pay Rs ${total} in cash when it arrives`));
  assert.ok(buyer.text.includes(`Total due on delivery: Rs ${total}`));
  assert.match(shop.subject, /New COD order/);
  assert.match(shop.text, /cash-on-delivery order to pack/);
  assert.ok(shop.text.includes(`Collect Rs ${total} on delivery`));
  assert.doesNotMatch(shop.text, /Total paid/);
});

test("a pay-online order asks the shop to confirm the QR payment and includes the reference", () => {
  const order = paid({ status: "pending", method: "online", ref: "TXN 123", test: false });
  const { buyer, shop } = orderMails(order, config);
  const total = (2 * jhakriPrice + DELIVERY.outside.price).toLocaleString("en-IN");
  assert.ok(buyer.text.includes(`Total to pay: Rs ${total}`));
  assert.match(buyer.text, /payment of Rs .* is being matched by hand/);
  assert.match(shop.subject, /New online order/);
  assert.match(shop.text, /pay-online order to confirm/);
  assert.ok(shop.text.includes("reference TXN 123"));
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

test("an online or COD order whose first email failed is tried again on the next check", async () => {
  const orders = [
    paid({ id: "LH-test01-aaaaaa", status: "pending", method: "online", ref: "TXN 1" }),
    paid({ id: "LH-test02-bbbbbb", status: "cod", method: "cod", ref: undefined }),
    paid({ id: "LH-test03-cccccc", status: "paid", method: "esewa", mailed: true }),
  ];
  const store = memoryOrderStore(orders);
  const mailed = [];
  const service = createOrderService({
    config,
    store,
    mailer: async (o) => {
      mailed.push(o.id);
    },
    fetchImpl: async () => {
      throw new Error("should not ask a payment provider");
    },
    logger: { log() {}, error() {} },
  });
  await service.recheck(Date.parse("2027-01-10T13:00:00Z"));
  assert.deepEqual(mailed.sort(), ["LH-test01-aaaaaa", "LH-test02-bbbbbb"]);
});

test("a pay-online order mails once when placed and once more if it is later paid", async () => {
  const order = paid({ status: "pending", method: "online", ref: undefined });
  const store = memoryOrderStore([order]);
  const keys = [];
  const mailer = createMailer({
    config,
    store,
    fetchImpl: async (url, o) => {
      keys.push(o.headers["Idempotency-Key"]);
      return { ok: true };
    },
    logger: { error() {} },
  });
  await mailer(await store.get(order.id));
  await mailer({ ...(await store.get(order.id)), status: "paid" });
  assert.deepEqual(keys.sort(), [
    `${order.id}-buyer`,
    `${order.id}-pending-buyer`,
    `${order.id}-pending-shop`,
    `${order.id}-shop`,
  ]);
});
