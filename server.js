// Laali Hills shop server: serves the site and takes payment through eSewa and Khalti.
// No dependencies (Node 22+). Run: node --env-file-if-exists=.env server.js
"use strict";
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { FOR_SALE, DELIVERY } = require("./products.js");

const env = process.env;
const LIVE = env.PAYMENTS === "live";
const PORT = Number(env.PORT || process.argv[2]) || 8787;
const PUBLIC_URL = (env.PUBLIC_URL || `http://localhost:${PORT}`).replace(
  /\/$/,
  "",
);
const ROOT = __dirname;
const ORDERS = path.join(ROOT, "orders");
const DIST = path.join(ROOT, "dist");

// eSewa ePay v2: developer.esewa.com.np/pages/Epay. The UAT code and key are eSewa's published test values.
const ESEWA = {
  form: LIVE
    ? "https://epay.esewa.com.np/api/epay/main/v2/form"
    : "https://rc-epay.esewa.com.np/api/epay/main/v2/form",
  status: LIVE
    ? "https://esewa.com.np/api/epay/transaction/status/"
    : "https://rc.esewa.com.np/api/epay/transaction/status/",
  code: env.ESEWA_PRODUCT_CODE || (LIVE ? "" : "EPAYTEST"),
  secret: env.ESEWA_SECRET || (LIVE ? "" : "8gBm/:&EnhH.1/q"),
};
// Khalti ePayment (KPG-2): docs.khalti.com/khalti-epayment. Keys come from test-admin.khalti.com (sandbox) or admin.khalti.com (live).
const KHALTI = {
  api: LIVE
    ? "https://khalti.com/api/v2/epayment/"
    : "https://dev.khalti.com/api/v2/epayment/",
  key: env.KHALTI_SECRET_KEY || "",
};
// Order emails go through Resend: resend.com/docs/api-reference/emails/send-email. All three settings are needed.
const MAIL = {
  key: env.RESEND_API_KEY,
  from: env.MAIL_FROM,
  shop: env.ORDERS_TO,
};
const mailOn = Boolean(MAIL.key && MAIL.from && MAIL.shop);
const methods = () =>
  [ESEWA.code && ESEWA.secret && "esewa", KHALTI.key && "khalti"].filter(
    Boolean,
  );

// Why the shop must not start with these settings, or null. A typo like PAYMENTS=Live would otherwise run test payments and still mark orders paid.
function configProblem(e) {
  if (e.PAYMENTS && e.PAYMENTS !== "test" && e.PAYMENTS !== "live")
    return `PAYMENTS must be "test" or "live", not "${e.PAYMENTS}".`;
  if (e.PAYMENTS !== "live") return null;
  if (!/^https:\/\//.test(e.PUBLIC_URL || ""))
    return "PAYMENTS=live needs PUBLIC_URL set to the real https address of the shop. Without it, people who pay are sent back to localhost.";
  if (!(e.ESEWA_PRODUCT_CODE && e.ESEWA_SECRET) && !e.KHALTI_SECRET_KEY)
    return "PAYMENTS=live needs the eSewa product code and secret, or the Khalti key.";
  return null;
}

/* ---------- Pure helpers (covered by server.test.js) ---------- */
const hmac = (secret, msg) =>
  crypto.createHmac("sha256", secret).update(msg).digest("base64");
const esewaMessage = (data, fieldNames) =>
  fieldNames
    .split(",")
    .map((f) => `${f}=${data[f]}`)
    .join(",");
const amountOf = (v) => Number(String(v).replace(/,/g, "")); // eSewa returns amounts like "1,000.0"
const sameText = (a, b) => {
  const [x, y] = [a, b].map((s) => Buffer.from(String(s)));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

// Price the bag from the server's own list. The browser only says which items, how many, and which delivery area.
function priceOrder(items, area) {
  if (!items || typeof items !== "object" || Array.isArray(items))
    throw new Error("Your bag is empty.");
  const lines = Object.entries(items).map(([id, qty]) => {
    const p = Object.hasOwn(FOR_SALE, id) && FOR_SALE[id];
    if (!p || !Number.isInteger(qty) || qty < 1 || qty > 20)
      throw new Error(
        "Something in your bag is no longer available. Please check it and try again.",
      );
    return {
      id,
      name: p.name,
      size: p.size,
      price: p.price,
      qty,
      total: p.price * qty,
    };
  });
  if (!lines.length) throw new Error("Your bag is empty.");
  const to = Object.hasOwn(DELIVERY, area) && DELIVERY[area];
  if (!to) throw new Error("Please choose where we are delivering.");
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  return {
    lines,
    subtotal,
    area: to.name,
    delivery: to.price,
    total: subtotal + to.price,
  };
}

function cleanCustomer(c) {
  const field = (k) =>
    String((c && c[k]) ?? "")
      .trim()
      .slice(0, 200);
  const out = {
    name: field("name"),
    email: field("email"),
    phone: field("phone"),
    address: field("address"),
    city: field("city"),
    country: "Nepal",
  }; // the delivery prices are for Nepal only
  for (const [k, v] of Object.entries(out))
    if (!v) throw new Error(`Please add your ${k}.`);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(out.email))
    throw new Error("Please check your email address.");
  return out;
}

/* ---------- Orders: one JSON file each in orders/ ---------- */
// shortcut: files on this server's disk; move to a database if the shop runs on more than one server or a host without a lasting disk.
const ORDER_ID = /^LH-[a-z0-9]+-[a-f0-9]{6}$/;
const orderFile = (id) => path.join(ORDERS, `${id}.json`);
const newId = () =>
  `LH-${Date.now().toString(36)}-${crypto.randomBytes(3).toString("hex")}`;
function readOrder(id) {
  if (!ORDER_ID.test(String(id))) return null;
  try {
    return JSON.parse(fs.readFileSync(orderFile(id), "utf8"));
  } catch {
    return null;
  }
}
function saveOrder(o) {
  fs.mkdirSync(ORDERS, { recursive: true });
  fs.writeFileSync(orderFile(o.id), JSON.stringify(o, null, 2));
  return o;
}
function finish(order, status, extra) {
  if ((readOrder(order.id) || {}).status === "paid")
    return `/?pay=paid&order=${order.id}`; // a slower or second answer must not undo or rewrite a confirmed payment
  const saved = saveOrder({
    ...order,
    status,
    updated: new Date().toISOString(),
    ...extra,
  });
  console.log(
    `order ${order.id}: ${status}${
      order.test ? " (TEST payment, no real money)" : ""
    }`,
  );
  if (status === "paid") mailOrder(saved); // not awaited: the shopper should not wait for our post
  return `/?pay=${status}&order=${order.id}`;
}

/* ---------- Order emails: one to the buyer, one to the shop, once an order is paid ---------- */
const rs = (n) => `Rs ${n.toLocaleString("en-IN")}`;
function orderMails(o) {
  const c = o.customer,
    test = o.test ? "TEST, no real money: " : "";
  const details = [
    ...o.lines.map((l) => `${l.qty} × ${l.name}, ${l.size}: ${rs(l.total)}`),
    `Delivery, ${o.area}: ${rs(o.delivery)}`,
    `Total paid: ${rs(o.total)}`,
    "",
    "Going to:",
    c.name,
    c.address,
    `${c.city}, ${c.country}`,
    c.phone,
    ...(o.giftMessage === null
      ? []
      : ["", `This is a gift. Message card: ${o.giftMessage || "no message"}`]),
  ].join("\n");
  return {
    buyer: {
      from: MAIL.from,
      to: [c.email],
      reply_to: MAIL.shop,
      subject: `${test}Your Laali Hills order ${o.id}`,
      text: `Thank you.\n\nWe have your order ${o.id}, and your payment has arrived.\n\n${details}\n\nIs something not right? Reply to this email.\n\nFrom the hills, to you.\nLaali Hills\n`,
    },
    shop: {
      from: MAIL.from,
      to: [MAIL.shop],
      reply_to: c.email,
      subject: `${test}New order ${o.id}, ${rs(o.total)}, ${o.area}`,
      text: `${test}A paid order to pack.\n\n${details}\n${
        c.email
      }\n\nPaid with ${o.method}${
        o.ref ? `, reference ${o.ref}` : ""
      }. Reply to this email to write to the buyer.\n`,
    },
  };
}
// Never throws. An order whose emails did not go out stays without `mailed`, and the re-check tries again for a day.
async function mailOrder(order) {
  if (!mailOn) return;
  try {
    await Promise.all(
      Object.entries(orderMails(order)).map(async ([who, mail]) => {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          signal: AbortSignal.timeout(15000),
          headers: {
            Authorization: `Bearer ${MAIL.key}`,
            "Content-Type": "application/json",
            "User-Agent": "shop-server/1.0",
            "Idempotency-Key": `${order.id}-${who}`,
          }, // the key stops a second try from sending a second copy
          body: JSON.stringify(mail),
        });
        if (!res.ok)
          throw new Error(
            `${who}: ${res.status} ${(await res.text()).slice(0, 200)}`,
          );
      }),
    );
    saveOrder({ ...order, ...readOrder(order.id), mailed: true });
  } catch (e) {
    console.error(`order ${order.id}: email not sent (${e.message})`);
  }
}

async function khalti(endpoint, body) {
  const res = await fetch(KHALTI.api + endpoint, {
    method: "POST",
    signal: AbortSignal.timeout(15000),
    headers: {
      Authorization: `Key ${KHALTI.key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  return res.json().catch(() => ({}));
}

/* ---------- Checkout: create the order, then hand over to eSewa or Khalti ---------- */
async function checkout(body) {
  if (!methods().includes(body.method))
    return [400, { error: "Please choose how you would like to pay." }];
  let priced, customer;
  try {
    priced = priceOrder(body.items, body.area);
    customer = cleanCustomer(body.customer);
  } catch (e) {
    return [400, { error: e.message }];
  }
  const order = saveOrder({
    id: newId(),
    created: new Date().toISOString(),
    status: "pending",
    method: body.method,
    test: !LIVE,
    ...priced,
    customer,
    giftMessage: body.gift ? String(body.message || "").slice(0, 240) : null,
  });

  if (order.method === "esewa") {
    const fields = {
      amount: String(order.subtotal),
      tax_amount: "0",
      product_service_charge: "0",
      product_delivery_charge: String(order.delivery),
      total_amount: String(order.total),
      transaction_uuid: order.id,
      product_code: ESEWA.code,
      success_url: `${PUBLIC_URL}/pay/esewa/return`,
      failure_url: `${PUBLIC_URL}/pay/esewa/cancelled`,
      signed_field_names: "total_amount,transaction_uuid,product_code",
    };
    fields.signature = hmac(
      ESEWA.secret,
      esewaMessage(fields, fields.signed_field_names),
    );
    return [200, { action: ESEWA.form, fields }];
  }

  const r = await khalti("initiate/", {
    return_url: `${PUBLIC_URL}/pay/khalti/return`,
    website_url: PUBLIC_URL,
    amount: order.total * 100,
    purchase_order_id: order.id,
    purchase_order_name: `Laali Hills order ${order.id}`,
    customer_info: {
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
    },
  }).catch(() => ({}));
  if (!r.payment_url) {
    finish(order, "failed", { khalti: r });
    const why = Object.entries(r).find(
      ([k, v]) => k !== "error_key" && Array.isArray(v),
    );
    return [
      502,
      {
        error: why
          ? `Khalti: ${why[1][0]}`
          : "Khalti could not start the payment. Please try again.",
      },
    ];
  }
  saveOrder({ ...order, pidx: r.pidx });
  return [200, { redirect: r.payment_url }];
}

/* ---------- What the provider says about an order: [status, details]. 'paid' only on a confirmed, matching amount ---------- */
async function esewaState(order) {
  const s = await fetch(
    `${ESEWA.status}?${new URLSearchParams({
      product_code: ESEWA.code,
      total_amount: String(order.total),
      transaction_uuid: order.id,
    })}`,
    { signal: AbortSignal.timeout(15000) },
  )
    .then((r) => r.json())
    .catch(() => ({}));
  if (s.status === "COMPLETE" && amountOf(s.total_amount) === order.total)
    return ["paid", { ref: s.ref_id }];
  if (!s.status || s.status === "PENDING" || s.status === "AMBIGUOUS")
    return ["checking", { esewa: s.status || "no answer" }];
  return ["failed", { esewa: s.status }];
}
async function khaltiState(order) {
  const s = await khalti("lookup/", { pidx: order.pidx }).catch(() => ({}));
  if (s.status === "Completed" && s.total_amount === order.total * 100)
    return ["paid", { ref: s.transaction_id }];
  if (s.status === "User canceled" || s.status === "Expired")
    return ["cancelled", { khalti: s.status }];
  if (!s.status || s.status === "Pending" || s.status === "Initiated")
    return ["checking", { khalti: s.status || "no answer" }];
  return ["failed", { khalti: s.status }];
}

/* ---------- Re-check: someone can pay and close the tab before coming back, so open orders are asked about again ---------- */
const RECHECK_FOR = { pending: 2 * 3600e3, checking: 24 * 3600e3 }; // how long after checkout each open state is still worth asking about
const RECHECK_EVERY = 5 * 60e3;
const dueForRecheck = (o, now = Date.now()) =>
  !!o &&
  Object.hasOwn(RECHECK_FOR, o.status) &&
  now - Date.parse(o.created) < RECHECK_FOR[o.status] &&
  (o.method === "esewa" || !!o.pidx);
async function recheck() {
  let files = [];
  try {
    files = fs.readdirSync(ORDERS);
  } catch {
    return;
  } // no orders yet
  const since = Date.now() - RECHECK_FOR.checking;
  for (const f of files) {
    const id = f.replace(/\.json$/, "");
    if (!(parseInt(id.split("-")[1], 36) > since)) continue; // the id carries the checkout time: old orders are skipped without opening the file
    const order = readOrder(id);
    if (order && order.status === "paid" && !order.mailed) {
      await mailOrder(order);
      continue;
    }
    if (!dueForRecheck(order)) continue;
    const [status, extra] = await (order.method === "esewa"
      ? esewaState(order)
      : khaltiState(order));
    // Only a confirmed payment is written here. Anything else may be a shopper still on the payment page.
    if (status === "paid")
      finish(order, "paid", {
        ...extra,
        note: "Confirmed by the re-check: the shopper did not come back to the site.",
      });
  }
}

/* ---------- Coming back: never trust the redirect alone, ask the provider ---------- */
async function esewaReturn(q) {
  let d;
  try {
    d = JSON.parse(Buffer.from(q.get("data") || "", "base64").toString("utf8"));
  } catch {
    return "/?pay=failed";
  }
  const order = readOrder(d && d.transaction_uuid);
  if (!order) return "/?pay=failed";
  if (order.status === "paid") return `/?pay=paid&order=${order.id}`;
  const signed =
    typeof d.signed_field_names === "string" &&
    sameText(
      d.signature,
      hmac(ESEWA.secret, esewaMessage(d, d.signed_field_names)),
    );
  if (!signed || d.product_code !== ESEWA.code)
    return `/?pay=checking&order=${order.id}`; // a damaged or forged reply must not close the order: it stays open, and the re-check asks eSewa itself
  const [status, extra] = await esewaState(order);
  return finish(
    order,
    status,
    status === "paid" ? { ...extra, esewaCode: d.transaction_code } : extra,
  );
}

async function khaltiReturn(q) {
  const order = readOrder(q.get("purchase_order_id"));
  if (!order || !order.pidx || order.pidx !== q.get("pidx"))
    return "/?pay=failed";
  if (order.status === "paid") return `/?pay=paid&order=${order.id}`;
  return finish(order, ...(await khaltiState(order)));
}

/* ---------- HTTP ---------- */
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};
const PAGE_FILES = new Set([
  "/index.html",
  "/our-story.html",
  "/help.html",
  "/shipping.html",
  "/returns.html",
  "/privacy.html",
  "/terms.html",
]);
const PUBLIC_ASSET =
  /^\/((app|site|products)\.js|favicon\.ico|assets\/[\w/-]+\.(webp|png|svg|jpg|jpeg|ico|js|css|avif|gif|woff|woff2))$/; // never server.js, .env or orders/

function send(
  res,
  code,
  body,
  type = "application/json; charset=utf-8",
  cache = "no-store",
) {
  res.writeHead(code, {
    "Content-Type": type,
    "Cache-Control": cache,
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "Referrer-Policy": "strict-origin-when-cross-origin",
  });
  res.end(
    typeof body === "string" || Buffer.isBuffer(body)
      ? body
      : JSON.stringify(body),
  );
}
function readJson(req) {
  return new Promise((ok, fail) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > 20000) {
        fail(new Error("too large"));
        req.destroy();
      } else chunks.push(c);
    });
    req.on("end", () => {
      try {
        ok(JSON.parse(Buffer.concat(chunks).toString("utf8")) || {});
      } catch {
        fail(new Error("bad json"));
      }
    });
    req.on("error", fail);
  });
}

const server = http.createServer(async (req, res) => {
  let url;
  try {
    url = new URL(req.url, PUBLIC_URL);
  } catch {
    return send(res, 400, "Bad request", "text/plain; charset=utf-8");
  }
  try {
    if (req.method === "GET" && url.pathname === "/api/config")
      return send(res, 200, { methods: methods(), test: !LIVE });
    if (req.method === "POST" && url.pathname === "/api/checkout") {
      const body = await readJson(req).catch(() => null);
      if (!body) return send(res, 400, { error: "Please try again." });
      const [code, out] = await checkout(body);
      return send(res, code, out);
    }
    if (req.method === "GET" && url.pathname === "/pay/esewa/return") {
      res.writeHead(303, { Location: await esewaReturn(url.searchParams) });
      return res.end();
    }
    if (req.method === "GET" && url.pathname === "/pay/esewa/cancelled") {
      res.writeHead(303, { Location: "/?pay=cancelled" });
      return res.end();
    }
    if (req.method === "GET" && url.pathname === "/pay/khalti/return") {
      res.writeHead(303, { Location: await khaltiReturn(url.searchParams) });
      return res.end();
    }
    const file = url.pathname === "/" ? "/index.html" : url.pathname;
    if (
      (req.method === "GET" || req.method === "HEAD") &&
      (PAGE_FILES.has(file) || PUBLIC_ASSET.test(file))
    ) {
      // Node leaves the body out of a HEAD answer itself
      const target = path.join(DIST, file.slice(1));
      return fs.readFile(target, (err, buf) =>
        err
          ? send(res, 404, "Not found", "text/plain; charset=utf-8")
          : send(
              res,
              200,
              buf,
              TYPES[path.extname(target)],
              file.startsWith("/assets/")
                ? "public, max-age=86400"
                : "no-cache",
            ),
      );
    }
    send(res, 404, "Not found", "text/plain; charset=utf-8");
  } catch (e) {
    console.error(e);
    send(res, 500, {
      error:
        "Something went wrong on our side. Your bag is safe; please try again.",
    });
  }
});

if (require.main === module) {
  const problem = configProblem(env);
  if (problem) {
    console.error(`Not starting: ${problem}`);
    process.exit(1);
  }
  if (!env.PAYMENTS)
    console.warn(
      "PAYMENTS is not set (is the .env file missing?): running TEST payments. No real money is taken.",
    );
  const again = () =>
    recheck()
      .catch(console.error)
      .finally(() => setTimeout(again, RECHECK_EVERY).unref()); // one pass at a time
  again();
  if (!methods().includes("esewa"))
    console.warn("eSewa is off: set ESEWA_PRODUCT_CODE and ESEWA_SECRET.");
  if (!KHALTI.key)
    console.warn(
      "Khalti is off: set KHALTI_SECRET_KEY (sandbox key from test-admin.khalti.com).",
    );
  if (!mailOn)
    console.warn(
      "Order emails are off: set RESEND_API_KEY, MAIL_FROM and ORDERS_TO.",
    );
  server.listen(PORT, () =>
    console.log(
      `Laali Hills shop on ${PUBLIC_URL} · ${
        LIVE ? "LIVE payments" : "test payments"
      } · ${methods().join(" + ") || "no payment methods"}`,
    ),
  );
}
module.exports = {
  hmac,
  esewaMessage,
  amountOf,
  priceOrder,
  cleanCustomer,
  esewaReturn,
  ORDER_ID,
  configProblem,
  dueForRecheck,
  orderMails,
  mailOrder,
  saveOrder,
  readOrder,
  orderFile,
  server,
};
