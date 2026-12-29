import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { createApp } from "../src/app.js";
import { loadConfig } from "../src/config/env.js";
import { memoryOrderStore } from "../src/repositories/orderStore.js";
import { hmac, esewaMessage } from "../src/services/pricing.js";
import { PRODUCTS, DELIVERY } from "../src/catalog.js";

const customer = {
  name: "Asha",
  email: "asha@example.com",
  phone: "9841000000",
  address: "Lakeside 6",
  city: "Pokhara",
};

const quiet = { error() {}, warn() {}, log() {} };

function setup({ env = {}, store = memoryOrderStore(), fetchImpl = async () => ({ ok: false }) } = {}) {
  const config = loadConfig({
    PAYMENTS: "test",
    PUBLIC_URL: "http://localhost:5174",
    KHALTI_SECRET_KEY: "test-khalti-key",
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

test("/api/config reports the enabled methods and test mode", async () => {
  const { app } = setup();
  await withServer(app, async (origin) => {
    const res = await req(origin, "/api/config");
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { methods: ["esewa", "khalti"], test: true });
  });
});

test("eSewa checkout builds a signed UAT form and saves the order before redirecting", async () => {
  const { config, store, app } = setup();
  await withServer(app, async (origin) => {
    const res = await req(origin, "/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: { jhakri: 2, ani: 1 }, area: "valley", method: "esewa", customer }),
    });
    assert.equal(res.status, 200);
    const out = await res.json();
    assert.equal(out.action, config.esewa.form);
    const price = Object.fromEntries(PRODUCTS.map((p) => [p.id, p.price]));
    const total = 2 * price.jhakri + price.ani + DELIVERY.valley.price;
    assert.equal(out.fields.total_amount, String(total));
    assert.equal(out.fields.signed_field_names, "total_amount,transaction_uuid,product_code");
    assert.equal(
      out.fields.signature,
      hmac(config.esewa.secret, esewaMessage(out.fields, out.fields.signed_field_names)),
    );
    assert.equal(out.fields.success_url, "http://localhost:5174/pay/esewa/return");
    const order = await store.get(out.fields.transaction_uuid);
    assert.equal(order.status, "pending");
    assert.equal(order.total, total);
    assert.equal(order.test, true);
  });
});

test("eSewa return verifies the signature and asks the gateway before confirming", async () => {
  const store = memoryOrderStore();
  const calls = [];
  let gatewayTotal = 0;
  const fetchImpl = async (url) => {
    calls.push(url);
    return {
      json: async () => ({ status: "COMPLETE", total_amount: `${gatewayTotal}.0`, ref_id: "REF-1" }),
    };
  };
  const { config, app } = setup({ store, fetchImpl });
  await withServer(app, async (origin) => {
    const start = await req(origin, "/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: { jhakri: 2 }, area: "outside", method: "esewa", customer }),
    });
    const { fields } = await start.json();
    const order = await store.get(fields.transaction_uuid);
    gatewayTotal = order.total;

    const bad = Buffer.from(JSON.stringify({
      transaction_uuid: order.id,
      product_code: config.esewa.code,
      total_amount: String(order.total),
      status: "COMPLETE",
      signed_field_names: "total_amount,transaction_uuid,product_code",
      signature: "forged",
    })).toString("base64");
    const r1 = await req(origin, `/pay/esewa/return?data=${encodeURIComponent(bad)}`);
    assert.equal(r1.status, 303);
    assert.equal(r1.headers.get("location"), `/?pay=checking&order=${order.id}`);
    assert.equal((await store.get(order.id)).status, "pending");

    const good = Buffer.from(JSON.stringify({
      transaction_uuid: order.id,
      product_code: config.esewa.code,
      total_amount: String(order.total),
      status: "COMPLETE",
      transaction_code: "ES-1",
      signed_field_names: "total_amount,transaction_uuid,product_code",
      signature: hmac(config.esewa.secret, esewaMessage({
        total_amount: String(order.total),
        transaction_uuid: order.id,
        product_code: config.esewa.code,
      }, "total_amount,transaction_uuid,product_code")),
    })).toString("base64");
    const r2 = await req(origin, `/pay/esewa/return?data=${encodeURIComponent(good)}`);
    assert.equal(r2.status, 303);
    assert.equal(r2.headers.get("location"), `/?pay=paid&order=${order.id}`);
    assert.match(calls.at(-1), /rc\.esewa\.com\.np\/api\/epay\/transaction\/status/);
    const done = await store.get(order.id);
    assert.equal(done.status, "paid");
    assert.equal(done.ref, "REF-1");
    assert.equal(done.esewaCode, "ES-1");
  });
});

test("Khalti checkout starts a sandbox payment and confirms on lookup", async () => {
  const store = memoryOrderStore();
  const price = PRODUCTS.find((p) => p.id === "ani").price;
  const fetchImpl = async (url, options) => {
    const body = JSON.parse(options.body);
    if (url.endsWith("initiate/"))
      return { json: async () => ({ pidx: "PIDX-1", payment_url: "https://dev.khalti.com/checkout/PIDX-1" }) };
    if (url.endsWith("lookup/"))
      return {
        json: async () => ({
          status: "Completed",
          total_amount: (price + DELIVERY.valley.price) * 100,
          transaction_id: "KH-1",
        }),
      };
    return { json: async () => ({}) };
  };
  const { app } = setup({ store, fetchImpl });
  await withServer(app, async (origin) => {
    const res = await req(origin, "/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: { ani: 1 }, area: "valley", method: "khalti", customer }),
    });
    assert.equal(res.status, 200);
    const out = await res.json();
    assert.equal(out.redirect, "https://dev.khalti.com/checkout/PIDX-1");
    const order = await store.get((await store.list())[0].id);
    assert.equal(order.pidx, "PIDX-1");
    assert.equal(order.total, price + DELIVERY.valley.price);

    const back = await req(origin, `/pay/khalti/return?pidx=PIDX-1&purchase_order_id=${order.id}`);
    assert.equal(back.status, 303);
    assert.equal(back.headers.get("location"), `/?pay=paid&order=${order.id}`);
    assert.equal((await store.get(order.id)).status, "paid");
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
