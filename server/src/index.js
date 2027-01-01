import { loadEnvFile, loadConfig, configProblem } from "./config/env.js";
import { createOrderStore } from "./repositories/orderStore.js";
import { createApp } from "./app.js";
import { RECHECK_EVERY } from "./services/orderService.js";

async function main() {
  loadEnvFile();
  const config = loadConfig();

  const problem = configProblem(process.env);
  if (problem) throw new Error(problem);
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

  await new Promise((resolve, reject) => {
    const server = app.listen(config.port, () => {
      console.log(
        `Laali Hills shop on ${config.publicUrl} - pay online by QR or cash on delivery - QR ${config.payQr}`,
      );
      resolve();
    });
    server.once("error", reject);
  });
}

main().catch((err) => {
  const message = String((err && err.message) || err).replace(
    /mongodb(?:\+srv)?:\/\/[^@\s]+@/gi,
    "mongodb://<redacted>@",
  );
  console.error(`Not starting: ${message}`);
  if (
    /mongo/i.test(message) &&
    !process.env.MONGODB_URI
  ) {
    console.error(
      "Set MONGODB_URI in the host's environment variables, and allow the host's IP addresses in MongoDB Atlas Network Access.",
    );
  }
  process.exit(1);
});
