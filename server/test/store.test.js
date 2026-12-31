import test from "node:test";
import assert from "node:assert/strict";
import { loadConfig } from "../src/config/env.js";
import { createOrderStore } from "../src/repositories/orderStore.js";

const quiet = { log() {}, warn() {}, error() {} };
const down = async () => {
  throw new Error("down");
};

test("local test mode falls back to memory on the default local URI, but a configured database is required", async () => {
  const local = loadConfig({ PAYMENTS: "test" });
  const memory = await createOrderStore(local, { connect: down, logger: quiet });
  assert.equal(memory.kind, "memory");

  const custom = loadConfig({
    PAYMENTS: "test",
    MONGODB_URI: "mongodb+srv://user:pass@cluster.example/laalihills?retryWrites=true",
  });
  await assert.rejects(
    () => createOrderStore(custom, { connect: down, logger: quiet }),
    /MongoDB is required but not reachable/,
  );

  const forced = loadConfig({ PAYMENTS: "test", ORDER_STORE: "mongo" });
  await assert.rejects(
    () => createOrderStore(forced, { connect: down, logger: quiet }),
    /MongoDB is required but not reachable/,
  );
});

test("ORDER_STORE=memory stays temporary even when a URI is set", async () => {
  const config = loadConfig({
    PAYMENTS: "test",
    ORDER_STORE: "memory",
    MONGODB_URI: "mongodb+srv://user:pass@cluster.example/laalihills",
  });
  const store = await createOrderStore(config, { connect: down, logger: quiet });
  assert.equal(store.kind, "memory");
});
