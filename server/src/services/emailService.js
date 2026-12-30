const rs = (n) => `Rs ${n.toLocaleString("en-IN")}`;

export function orderMails(order, config) {
  const c = order.customer;
  const test = order.test ? "TEST, no real money: " : "";
  const paid = order.status === "paid";
  const cod = order.method === "cod";
  const online = order.method === "online";
  const totalLine = paid
    ? `Total paid: ${rs(order.total)}`
    : cod
      ? `Total due on delivery: ${rs(order.total)}`
      : `Total to pay: ${rs(order.total)}`;
  const details = [
    ...order.lines.map((l) => `${l.qty} × ${l.name}, ${l.size}: ${rs(l.total)}`),
    `Delivery, ${order.area}: ${rs(order.delivery)}`,
    totalLine,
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

  let buyerLead, shopLead, shopSubject, shopPayment;
  if (cod) {
    buyerLead = `We have your order ${order.id}. Pay ${rs(order.total)} in cash when it arrives.`;
    shopLead = `A cash-on-delivery order to pack. Collect ${rs(order.total)} on delivery.`;
    shopSubject = `New COD order ${order.id}, ${rs(order.total)}, ${order.area}`;
    shopPayment = "Payment: Cash on delivery.";
  } else if (online && !paid) {
    buyerLead = `We have your order ${order.id}. Your payment of ${rs(order.total)} is being matched by hand. If you have not paid yet, scan the payment QR at checkout with your bank or wallet app, and add your order number to the note.`;
    shopLead = `A pay-online order to confirm. Check that ${rs(order.total)} has arrived before packing.`;
    shopSubject = `New online order ${order.id}, ${rs(order.total)}, ${order.area}`;
    shopPayment = `Payment: Pay online by QR${
      order.ref ? `, reference ${order.ref}` : ""
    }.`;
  } else {
    buyerLead = `We have your order ${order.id}, and your payment has arrived.`;
    shopLead = "A paid order to pack.";
    shopSubject = `New order ${order.id}, ${rs(order.total)}, ${order.area}`;
    shopPayment = `Paid with ${order.method}${
      order.ref ? `, reference ${order.ref}` : ""
    }.`;
  }

  return {
    buyer: {
      from: config.mail.from,
      to: [c.email],
      reply_to: config.mail.shop,
      subject: `${test}Your Laali Hills order ${order.id}`,
      text: `Thank you.\n\n${buyerLead}\n\n${details}\n\nIs something not right? Reply to this email.\n\nFrom the hills, to you.\nLaali Hills\n`,
    },
    shop: {
      from: config.mail.from,
      to: [config.mail.shop],
      reply_to: c.email,
      subject: `${test}${shopSubject}`,
      text: `${test}${shopLead}\n\n${details}\n${c.email}\n\n${shopPayment} Reply to this email to write to the buyer.\n`,
    },
  };
}

// Never throws. An order whose emails did not go out stays without `mailed`, and the re-check tries again for a day.
export function createMailer({ config, store, fetchImpl = globalThis.fetch, logger = console }) {
  return async function mailOrder(order) {
    if (!config.mail.on) return;
    // Status in the key lets a paid confirmation follow the earlier placed mail, while retries stay single copies.
    const key = order.status === "paid" ? order.id : `${order.id}-${order.status}`;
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
              "Idempotency-Key": `${key}-${who}`,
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
