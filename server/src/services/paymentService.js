import { esewaMessage, hmac, priceOrder, cleanCustomer, sameText } from "./pricing.js";
import { khaltiRequest, esewaState, khaltiState } from "./providerState.js";
import { newId } from "./orderService.js";

const cleanRef = (v) => String(v ?? "").trim().replace(/\s+/g, " ").slice(0, 80);

export function createPaymentService({ config, store, orderService, fetchImpl = globalThis.fetch }) {
  async function checkout(body) {
    if (!config.methods.includes(body.method))
      return [400, { error: "Please choose how you would like to pay." }];
    let priced, customer;
    try {
      priced = priceOrder(body.items, body.area);
      customer = cleanCustomer(body.customer);
    } catch (e) {
      return [400, { error: e.message }];
    }
    const method = body.method;
    const gateway = method === "esewa" || method === "khalti";
    const ref = method === "online" ? cleanRef(body.ref) : "";
    const order = await store.save({
      id: newId(),
      created: new Date().toISOString(),
      status: method === "cod" ? "cod" : "pending",
      method,
      test: gateway ? !config.live : false,
      ...priced,
      customer,
      giftMessage: body.gift ? String(body.message || "").slice(0, 240) : null,
      ...(ref ? { ref } : {}),
    });

    if (method === "online" || method === "cod") {
      orderService.placed(order);
      return [
        200,
        {
          order: {
            id: order.id,
            method: order.method,
            status: order.status,
            total: order.total,
          },
        },
      ];
    }

    // eSewa and Khalti: left ready for later; config.methods does not include them yet.
    if (order.method === "esewa") {
      const fields = {
        amount: String(order.subtotal),
        tax_amount: "0",
        product_service_charge: "0",
        product_delivery_charge: String(order.delivery),
        total_amount: String(order.total),
        transaction_uuid: order.id,
        product_code: config.esewa.code,
        success_url: `${config.publicUrl}/pay/esewa/return`,
        failure_url: `${config.publicUrl}/pay/esewa/cancelled`,
        signed_field_names: "total_amount,transaction_uuid,product_code",
      };
      fields.signature = hmac(
        config.esewa.secret,
        esewaMessage(fields, fields.signed_field_names),
      );
      return [200, { action: config.esewa.form, fields }];
    }

    const r = await khaltiRequest(
      config,
      "initiate/",
      {
        return_url: `${config.publicUrl}/pay/khalti/return`,
        website_url: config.publicUrl,
        amount: order.total * 100,
        purchase_order_id: order.id,
        purchase_order_name: `Laali Hills order ${order.id}`,
        customer_info: {
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
        },
      },
      fetchImpl,
    ).catch(() => ({}));
    if (!r.payment_url) {
      await orderService.finish(order, "failed", { khalti: r });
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
    await store.save({ ...order, pidx: r.pidx });
    return [200, { redirect: r.payment_url }];
  }

  // Coming back: never trust the redirect alone, ask the provider.
  async function esewaReturn(q) {
    let d;
    try {
      d = JSON.parse(Buffer.from(q.get("data") || "", "base64").toString("utf8"));
    } catch {
      return "/?pay=failed";
    }
    const order = await store.get(d && d.transaction_uuid);
    if (!order) return "/?pay=failed";
    if (order.status === "paid") return `/?pay=paid&order=${order.id}`;
    const signed =
      typeof d.signed_field_names === "string" &&
      sameText(
        d.signature,
        hmac(config.esewa.secret, esewaMessage(d, d.signed_field_names)),
      );
    if (!signed || d.product_code !== config.esewa.code)
      return `/?pay=checking&order=${order.id}`; // a damaged or forged reply must not close the order: it stays open, and the re-check asks eSewa itself
    const [status, extra] = await esewaState(config, order, fetchImpl);
    return orderService.finish(
      order,
      status,
      status === "paid" ? { ...extra, esewaCode: d.transaction_code } : extra,
    );
  }

  async function khaltiReturn(q) {
    const order = await store.get(q.get("purchase_order_id"));
    if (!order || !order.pidx || order.pidx !== q.get("pidx"))
      return "/?pay=failed";
    if (order.status === "paid") return `/?pay=paid&order=${order.id}`;
    return orderService.finish(order, ...(await khaltiState(config, order, fetchImpl)));
  }

  return { checkout, esewaReturn, khaltiReturn };
}
