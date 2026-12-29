import crypto from "node:crypto";
import { FOR_SALE, DELIVERY } from "../../../shared/catalog.js";

export const hmac = (secret, msg) =>
  crypto.createHmac("sha256", secret).update(msg).digest("base64");

export const esewaMessage = (data, fieldNames) =>
  fieldNames
    .split(",")
    .map((f) => `${f}=${data[f]}`)
    .join(",");

export const amountOf = (v) => Number(String(v).replace(/,/g, "")); // eSewa returns amounts like "1,000.0"

export const sameText = (a, b) => {
  const [x, y] = [a, b].map((s) => Buffer.from(String(s)));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

// Price the bag from the server's own list. The browser only says which items, how many, and which delivery area.
export function priceOrder(items, area) {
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

export function cleanCustomer(c) {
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
