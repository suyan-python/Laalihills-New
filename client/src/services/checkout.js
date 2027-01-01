// Development uses the Vite proxy. Production calls the live Render backend,
// and VITE_API_URL can still override it for another deployment.
const API_BASE = String(
  import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD ? "https://laalihills-new.onrender.com" : ""),
).replace(/\/$/, "");
const apiUrl = (path) => `${API_BASE}${path}`;

export async function loadCheckoutConfig() {
  const res = await fetch(apiUrl("/api/config"));
  if (!res.ok) throw new Error("Could not reach the shop.");
  return res.json(); // { methods: ["online", "cod"], qr: "/assets/pay/esewa.jpg" }
}

// Sends only the bag keys, quantities, delivery area, delivery details and the
// payment method. The server prices everything and saves the order.
export async function startCheckout(payload) {
  let res;
  try {
    res = await fetch(apiUrl("/api/checkout"), {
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
