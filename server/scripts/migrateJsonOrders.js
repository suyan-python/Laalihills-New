// Copy old orders/*.json from server/orders into MongoDB. Run: npm run migrate:orders -w server
// Requires MONGODB_URI to point at a reachable MongoDB. Old files are left in place.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnvFile, loadConfig } from "../src/config/env.js";
import { connectMongoStore, ORDER_ID } from "../src/repositories/orderStore.js";

loadEnvFile();
const config = loadConfig();
const ordersDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../orders");
const dry = process.argv.includes("--dry-run");

const files = fs.existsSync(ordersDir)
  ? fs.readdirSync(ordersDir).filter((f) => f.endsWith(".json"))
  : [];
if (!files.length) {
  console.log("No old server/orders/*.json files to migrate.");
  process.exit(0);
}

const store = dry ? null : await connectMongoStore(config.mongodbUri);
let count = 0;
for (const f of files) {
  try {
    const order = JSON.parse(fs.readFileSync(path.join(ordersDir, f), "utf8"));
    if (!ORDER_ID.test(String(order.id))) throw new Error("bad order id");
    if (!dry) await store.save(order);
    count++;
  } catch (e) {
    console.error(`skipped ${f}: ${e.message}`);
  }
}
if (store) await store.close();
console.log(`${dry ? "Would migrate" : "Migrated"} ${count} of ${files.length} orders.`);
