import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { createApp } from "../src/app.js";
import { loadConfig } from "../src/config/env.js";
import { memoryOrderStore } from "../src/repositories/orderStore.js";
import { PRODUCTS, DELIVERY } from "../src/catalog.js";

const customer = {
  name: "Asha",
  email: "asha@example.com",
  phone: "9841000000",
  address: "Lakeside 6",
  city: "Pokhara",
};

const quiet = { error() {}, warn() {}, log() {} };
const price = Object.fromEntries(PRODUCTS.map((p) => [p.id, p.price]));

function setup({ env = {}, store = memoryOrderStore(), fetchImpl = async () => ({ ok: false }) } = {}) {
  const config = loadConfig({
    PAYMENTS: "test",
    PUBLIC_URL: "http://localhost:5174",
    ...env,
  });
  const app = createApp({ config, orderStore: store, fetchImpl, logger: quiet });
  return { config, store, app };
}

async function withServer(app, fn) {
  const server = http.createServer(app);
  await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
  const origin = `http://127.0.0.1:${server.address().port}`;
  try {
    return await fn(origin);
  } finally {
    await new Promise((ok) => server.close(ok));
  }
}

const req = (origin, path, options = {}) =>
  fetch(origin + path, { redirect: "manual", ...options });

const postOrder = (origin, body) =>
  req(origin, "/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

test("/api/config reports pay online (QR) and cash on delivery", async () => {
  const { app } = setup();
  await withServer(app, async (origin) => {
    const res = await req(origin, "/api/config");
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), {
      methods: ["online", "cod"],
      qr: "/assets/pay/esewa.jpg",
    });
  });
});

test("cross-origin checkout is allowed when CLIENT_ORIGIN is unset, and restricted when set", async () => {
  const open = setup();
  await withServer(open.app, async (origin) => {
    const res = await req(origin, "/api/config", { headers: { Origin: "https://shop.example" } });
    assert.equal(res.headers.get("access-control-allow-origin"), "https://shop.example");
  });

  const limited = setup({ env: { CLIENT_ORIGIN: "https://shop.example/" } });
  await withServer(limited.app, async (origin) => {
    const allowed = await req(origin, "/api/config", {
      headers: { Origin: "https://shop.example" },
    });
    assert.equal(allowed.headers.get("access-control-allow-origin"), "https://shop.example");
    const blocked = await req(origin, "/api/config", {
      headers: { Origin: "https://elsewhere.example" },
    });
    assert.equal(blocked.headers.get("access-control-allow-origin"), null);
  });
});

test("pay online saves a pending order with the reference and returns it to the drawer", async () => {
  const { store, app } = setup();
  await withServer(app, async (origin) => {
    const res = await postOrder(origin, {
      items: { jhakri: 2, ani: 1 },
      area: "valley",
      method: "online",
      ref: "  TXN  123  ",
      customer,
    });
    assert.equal(res.status, 200);
    const out = await res.json();
    const total = 2 * price.jhakri + price.ani + DELIVERY.valley.price;
    assert.deepEqual(out.order, {
      id: out.order.id,
      method: "online",
      status: "pending",
      total,
    });
    const order = await store.get(out.order.id);
    assert.equal(order.status, "pending");
    assert.equal(order.method, "online");
    assert.equal(order.ref, "TXN 123");
    assert.equal(order.test, false);
    assert.equal(order.total, total);
    assert.equal(order.giftMessage, null);
    assert.equal(order.customer.city, "Pokhara");
  });
});

test("cash on delivery saves a cod order, priced by the server", async () => {
  const { store, app } = setup();
  await withServer(app, async (origin) => {
    const res = await postOrder(origin, {
      items: { kala: 1 },
      area: "outside",
      method: "cod",
      ref: "ignored",
      gift: true,
      message: "For you",
      customer,
    });
    assert.equal(res.status, 200);
    const out = await res.json();
    const total = price.kala + DELIVERY.outside.price;
    assert.equal(out.order.status, "cod");
    assert.equal(out.order.method, "cod");
    assert.equal(out.order.total, total);
    const order = await store.get(out.order.id);
    assert.equal(order.status, "cod");
    assert.equal(order.method, "cod");
    assert.equal(order.ref, undefined);
    assert.equal(order.giftMessage, "For you");
    assert.equal(order.test, false);
    assert.equal(order.total, total);
  });
});

test("gateway methods and unknown methods are refused until switched on", async () => {
  const { store, app } = setup();
  await withServer(app, async (origin) => {
    for (const method of ["esewa", "khalti", "card", ""]) {
      const res = await postOrder(origin, {
        items: { ani: 1 },
        area: "valley",
        method,
        customer,
      });
      assert.equal(res.status, 400, method);
      assert.match((await res.json()).error, /how you would like to pay/);
    }
    assert.equal((await store.list()).length, 0);
  });
});

test("criteria are checked before an order is saved", async () => {
  const { store, app } = setup();
  await withServer(app, async (origin) => {
    const badArea = await postOrder(origin, { items: { ani: 1 }, area: "moon", method: "cod", customer });
    assert.equal(badArea.status, 400);
    assert.match((await badArea.json()).error, /where we are delivering/);

    const badCustomer = await postOrder(origin, {
      items: { ani: 1 },
      area: "valley",
      method: "online",
      customer: { ...customer, email: "nope" },
    });
    assert.equal(badCustomer.status, 400);
    assert.match((await badCustomer.json()).error, /email/);
    assert.equal((await store.list()).length, 0);
  });
});

test("legacy .html links redirect to clean URLs keeping the query (the browser keeps the hash)", async () => {
  const { app } = setup();
  await withServer(app, async (origin) => {
    const res = await req(origin, "/our-story.html?pay=paid&order=LH-x-123456");
    assert.equal(res.status, 301);
    assert.equal(res.headers.get("location"), "/our-story?pay=paid&order=LH-x-123456");
    const home = await req(origin, "/index.html");
    assert.equal(home.status, 301);
    assert.equal(home.headers.get("location"), "/");
  });
});

test("malformed checkout JSON gets a 400 and the shop keeps running", async () => {
  const { app } = setup();
  await withServer(app, async (origin) => {
    const bad = await req(origin, "/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{broken",
    });
    assert.equal(bad.status, 400);
    assert.equal((await req(origin, "/api/config")).status, 200);
  });
});
