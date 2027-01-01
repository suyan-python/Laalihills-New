// Empty by default: the Vite dev proxy forwards /api to Express, and in production
// Express serves this site and the API on the same origin. Set VITE_API_URL only
// when the frontend is hosted separately from the backend.
const API_BASE = String(import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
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
