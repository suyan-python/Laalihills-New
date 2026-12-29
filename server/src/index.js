import { loadEnvFile, loadConfig, configProblem } from "./config/env.js";
import { createOrderStore } from "./repositories/orderStore.js";
import { createApp } from "./app.js";
import { RECHECK_EVERY } from "./services/orderService.js";

loadEnvFile();
const config = loadConfig();

const problem = configProblem(process.env);
if (problem) {
  console.error(`Not starting: ${problem}`);
  process.exit(1);
}
if (!process.env.PAYMENTS)
  console.warn(
    "PAYMENTS is not set (is the .env file missing?): running TEST payments. No real money is taken.",
  );

const orderStore = await createOrderStore(config);
const app = createApp({ config, orderStore });

const again = () =>
  app.locals.services.orderService
    .recheck()
    .catch(console.error)
    .finally(() => setTimeout(again, RECHECK_EVERY).unref()); // one pass at a time
again();

if (!config.methods.includes("esewa"))
  console.warn("eSewa is off: set ESEWA_PRODUCT_CODE and ESEWA_SECRET.");
if (!config.khalti.key)
  console.warn(
    "Khalti is off: set KHALTI_SECRET_KEY (sandbox key from test-admin.khalti.com).",
  );
if (!config.mail.on)
  console.warn(
    "Order emails are off: set RESEND_API_KEY, MAIL_FROM and ORDERS_TO.",
  );

app.listen(config.port, () =>
  console.log(
    `Laali Hills shop on ${config.publicUrl} · ${
      config.live ? "LIVE payments" : "test payments"
    } · ${config.methods.join(" + ") || "no payment methods"}`,
  ),
);
