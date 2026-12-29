const rs = (n) => `Rs ${n.toLocaleString("en-IN")}`;

export function orderMails(order, config) {
  const c = order.customer;
  const test = order.test ? "TEST, no real money: " : "";
  const details = [
    ...order.lines.map((l) => `${l.qty} × ${l.name}, ${l.size}: ${rs(l.total)}`),
    `Delivery, ${order.area}: ${rs(order.delivery)}`,
    `Total paid: ${rs(order.total)}`,
    "",
    "Going to:",
    c.name,
    c.address,
    `${c.city}, ${c.country}`,
    c.phone,
    ...(order.giftMessage === null
      ? []
      : ["", `This is a gift. Message card: ${order.giftMessage || "no message"}`]),
  ].join("\n");
  return {
    buyer: {
      from: config.mail.from,
      to: [c.email],
      reply_to: config.mail.shop,
      subject: `${test}Your Laali Hills order ${order.id}`,
      text: `Thank you.\n\nWe have your order ${order.id}, and your payment has arrived.\n\n${details}\n\nIs something not right? Reply to this email.\n\nFrom the hills, to you.\nLaali Hills\n`,
    },
    shop: {
      from: config.mail.from,
      to: [config.mail.shop],
      reply_to: c.email,
      subject: `${test}New order ${order.id}, ${rs(order.total)}, ${order.area}`,
      text: `${test}A paid order to pack.\n\n${details}\n${
        c.email
      }\n\nPaid with ${order.method}${
        order.ref ? `, reference ${order.ref}` : ""
      }. Reply to this email to write to the buyer.\n`,
    },
  };
}

// Never throws. An order whose emails did not go out stays without `mailed`, and the re-check tries again for a day.
export function createMailer({ config, store, fetchImpl = globalThis.fetch, logger = console }) {
  return async function mailOrder(order) {
    if (!config.mail.on) return;
    try {
      await Promise.all(
        Object.entries(orderMails(order, config)).map(async ([who, mail]) => {
          const res = await fetchImpl("https://api.resend.com/emails", {
            method: "POST",
            signal: AbortSignal.timeout(15000),
            headers: {
              Authorization: `Bearer ${config.mail.key}`,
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
      const current = await store.get(order.id);
      if (current) await store.save({ ...current, mailed: true });
    } catch (e) {
      logger.error(`order ${order.id}: email not sent (${e.message})`);
    }
  };
}
