import crypto from "node:crypto";
import { providerState } from "./providerState.js";

// How long after checkout each open state is still worth asking about, and how often to ask.
export const RECHECK_FOR = { pending: 2 * 3600e3, checking: 24 * 3600e3 };
export const RECHECK_EVERY = 5 * 60e3;

export const newId = () =>
  `LH-${Date.now().toString(36)}-${crypto.randomBytes(3).toString("hex")}`;

export const dueForRecheck = (o, now = Date.now()) =>
  !!o &&
  Object.hasOwn(RECHECK_FOR, o.status) &&
  now - Date.parse(o.created) < RECHECK_FOR[o.status] &&
  (o.method === "esewa" || !!o.pidx);

export function createOrderService({ config, store, mailer, fetchImpl = globalThis.fetch, logger = console }) {
  // An order placed directly: pay online by QR (pending until matched) or cash on delivery.
  function placed(order) {
    logger.log(
      `order ${order.id}: placed (${order.method}${order.status === "cod" ? ", collect on delivery" : ", awaiting payment"})${
        order.test ? " (TEST payment, no real money)" : ""
      }`,
    );
    mailer(order); // not awaited: the shopper should not wait for our post
  }

  async function finish(order, status, extra = {}) {
    if ((await store.get(order.id))?.status === "paid")
      return `/?pay=paid&order=${order.id}`; // a slower or second answer must not undo or rewrite a confirmed payment
    const saved = await store.save({
      ...order,
      status,
      updated: new Date().toISOString(),
      ...extra,
    });
    logger.log(
      `order ${order.id}: ${status}${
        order.test ? " (TEST payment, no real money)" : ""
      }`,
    );
    if (status === "paid") mailer(saved); // not awaited: the shopper should not wait for our post
    return `/?pay=${status}&order=${order.id}`;
  }

  // Someone can pay and close the tab before coming back, so open orders are asked about again.
  // Only a confirmed payment is written here. Anything else may be a shopper still on the payment page.
  async function recheck(now = Date.now()) {
    const since = now - RECHECK_FOR.checking;
    for (const order of await store.list(since)) {
      // Retry any email that did not go out, including online and COD orders that are not paid yet.
      if (
        !order.mailed &&
        (order.status === "paid" ||
          order.status === "cod" ||
          (order.status === "pending" && order.method === "online"))
      ) {
        await mailer(order);
        continue;
      }
      if (!dueForRecheck(order, now)) continue;
      const [status, extra] = await providerState(config, order, fetchImpl);
      if (status === "paid")
        await finish(order, "paid", {
          ...extra,
          note: "Confirmed by the re-check: the shopper did not come back to the site.",
        });
    }
  }

  return { placed, finish, recheck };
}
