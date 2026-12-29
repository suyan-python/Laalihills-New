export async function loadCheckoutConfig() {
  const res = await fetch("/api/config");
  if (!res.ok) throw new Error("Could not reach the shop.");
  return res.json(); // { methods: ["esewa", "khalti"], test: true }
}

// Sends only the bag keys, quantities, delivery area and delivery details. The server prices everything.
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
  return data; // { action, fields } for eSewa, or { redirect } for Khalti
}

export function postForm(action, fields) {
  const form = document.createElement("form");
  form.method = "POST";
  form.action = action;
  for (const [name, value] of Object.entries(fields)) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.append(input);
  }
  document.body.append(form);
  form.submit();
}
