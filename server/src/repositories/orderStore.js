import mongoose from "mongoose";
import { DEFAULT_MONGODB_URI } from "../config/env.js";
import { orderSchema, toOrder } from "../models/Order.js";

export const ORDER_ID = /^LH-[a-z0-9]+-[a-f0-9]{6}$/;

export function memoryOrderStore(initial = []) {
  const orders = new Map(initial.map((o) => [o.id, structuredClone(o)]));
  return {
    kind: "memory",
    async save(order) {
      const copy = structuredClone(order);
      orders.set(copy.id, copy);
      return structuredClone(copy);
    },
    async get(id) {
      if (!ORDER_ID.test(String(id))) return null;
      const o = orders.get(id);
      return o ? structuredClone(o) : null;
    },
    async list(since = 0) {
      return [...orders.values()]
        .filter((o) => Date.parse(o.created) >= since)
        .map((o) => structuredClone(o));
    },
    async close() {},
  };
}

export async function connectMongoStore(uri, logger = console) {
  const connection = await mongoose
    .createConnection(uri, {
      serverSelectionTimeoutMS: 3000,
      bufferCommands: false,
      maxPoolSize: 10,
    })
    .asPromise();
  const Model = connection.model("Order", orderSchema);
  return {
    kind: "mongo",
    connection,
    async save(order) {
      const { id, ...data } = order;
      const doc = await Model.findByIdAndUpdate(
        id,
        { $set: data },
        { upsert: true, new: true },
      );
      return toOrder(doc);
    },
    async get(id) {
      if (!ORDER_ID.test(String(id))) return null;
      return toOrder(await Model.findById(id).lean());
    },
    async list(since = 0) {
      const filter = since
        ? { created: { $gte: new Date(since).toISOString() } }
        : {};
      const docs = await Model.find(filter).lean();
      return docs.map(toOrder);
    },
    async close() {
      await connection.close();
    },
  };
}

// On the default local address, local test mode may fall back to memory so the shop can be tried
// without MongoDB. Production, live payments, ORDER_STORE=mongo, or a custom database URI always
// require MongoDB: an order must never silently land in memory once a real database is configured.
export async function createOrderStore(config, { connect = connectMongoStore, logger = console } = {}) {
  if (config.orderStoreMode === "memory") {
    logger.warn("ORDER_STORE=memory: orders live only in this process and will be lost on restart.");
    return memoryOrderStore();
  }
  try {
    const store = await connect(config.mongodbUri, logger);
    logger.log(`Orders stored in MongoDB (${store.kind}).`);
    return store;
  } catch (err) {
    const customDatabase = Boolean(
      config.mongodbUri && config.mongodbUri !== DEFAULT_MONGODB_URI,
    );
    if (
      config.orderStoreMode === "mongo" ||
      config.isProduction ||
      config.live ||
      customDatabase
    ) {
      throw new Error(`MongoDB is required but not reachable: ${err.message}`);
    }
    logger.warn(
      `MongoDB not reachable (${err.message}). Falling back to in-memory orders for local test mode; orders will not be in MongoDB. Set MONGODB_URI to use your database.`,
    );
    return memoryOrderStore();
  }
}
