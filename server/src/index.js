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
const orderStore = await createOrderStore(config);
const app = createApp({ config, orderStore });

const again = () =>
  app.locals.services.orderService
    .recheck()
    .catch(console.error)
    .finally(() => setTimeout(again, RECHECK_EVERY).unref()); // one pass at a time
again();

if (!config.mail.on)
  console.warn(
    "Order emails are off: set RESEND_API_KEY, MAIL_FROM and ORDERS_TO.",
  );

app.listen(config.port, () =>
  console.log(
    `Laali Hills shop on ${config.publicUrl} · pay online by QR or cash on delivery · QR ${config.payQr}`,
  ),
);
