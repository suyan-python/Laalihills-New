export async function loadCheckoutConfig() {
  const res = await fetch("/api/config");
  if (!res.ok) throw new Error("Could not reach the shop.");
  return res.json(); // { methods: ["online", "cod"], qr: "/assets/pay/qr.svg" }
}

// Sends only the bag keys, quantities, delivery area, delivery details and the
// payment method. The server prices everything and saves the order.
export async function startCheckout(payload) {
  let res;
  try {
    res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error("Could not reach the shop. Please try again.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Please try again.");
  return data; // { order: { id, method, status, total } }
}
