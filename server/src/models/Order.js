import mongoose from "mongoose";

// The document shape matches the old orders/*.json files, so the migration script can copy them straight in.
const lineSchema = new mongoose.Schema(
  {
    id: String,
    name: String,
    size: String,
    price: Number,
    qty: Number,
    total: Number,
  },
  { _id: false },
);

const customerSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    country: String,
  },
  { _id: false },
);

export const orderSchema = new mongoose.Schema(
  {
    _id: String, // LH-<base36 time>-<6 hex>
    created: String, // ISO date
    updated: String,
    status: {
      type: String,
      enum: ["pending", "checking", "paid", "failed", "cancelled", "cod"],
      required: true,
    },
    method: { type: String, enum: ["online", "cod", "esewa", "khalti"], required: true },
    test: Boolean,
    lines: [lineSchema],
    subtotal: Number,
    area: String,
    delivery: Number,
    total: Number,
    customer: customerSchema,
    giftMessage: { type: String, default: null },
    ref: String,
    esewaCode: String,
    khalti: mongoose.Schema.Types.Mixed,
    pidx: String,
    mailed: Boolean,
    note: String,
  },
  { collection: "orders", versionKey: false },
);

orderSchema.index({ created: -1 });
orderSchema.index({ status: 1 });

export const toOrder = (doc) => {
  if (!doc) return null;
  const obj = typeof doc.toObject === "function" ? doc.toObject() : { ...doc };
  const { _id, ...rest } = obj;
  return { id: _id, ...rest };
};

// A model is created on the actual connection by repositories/orderStore.js.
