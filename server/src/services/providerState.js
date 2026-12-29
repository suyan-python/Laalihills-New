import { amountOf } from "./pricing.js";

const timeout = () => AbortSignal.timeout(15000);

export async function khaltiRequest(config, endpoint, body, fetchImpl = globalThis.fetch) {
  const res = await fetchImpl(config.khalti.api + endpoint, {
    method: "POST",
    signal: timeout(),
    headers: {
      Authorization: `Key ${config.khalti.key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  return res.json().catch(() => ({}));
}

// What the provider says about an order: [status, details]. 'paid' only on a confirmed, matching amount.
export async function esewaState(config, order, fetchImpl = globalThis.fetch) {
  const s = await fetchImpl(
    `${config.esewa.status}?${new URLSearchParams({
      product_code: config.esewa.code,
      total_amount: String(order.total),
      transaction_uuid: order.id,
    })}`,
    { signal: timeout() },
  )
    .then((r) => r.json())
    .catch(() => ({}));
  if (s.status === "COMPLETE" && amountOf(s.total_amount) === order.total)
    return ["paid", { ref: s.ref_id }];
  if (!s.status || s.status === "PENDING" || s.status === "AMBIGUOUS")
    return ["checking", { esewa: s.status || "no answer" }];
  return ["failed", { esewa: s.status }];
}

export async function khaltiState(config, order, fetchImpl = globalThis.fetch) {
  const s = await khaltiRequest(config, "lookup/", { pidx: order.pidx }, fetchImpl).catch(() => ({}));
  if (s.status === "Completed" && s.total_amount === order.total * 100)
    return ["paid", { ref: s.transaction_id }];
  if (s.status === "User canceled" || s.status === "Expired")
    return ["cancelled", { khalti: s.status }];
  if (!s.status || s.status === "Pending" || s.status === "Initiated")
    return ["checking", { khalti: s.status || "no answer" }];
  return ["failed", { khalti: s.status }];
}

export const providerState = (config, order, fetchImpl) =>
  order.method === "esewa"
    ? esewaState(config, order, fetchImpl)
    : khaltiState(config, order, fetchImpl);
