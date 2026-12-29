// Environment settings for the shop server. loadConfig takes an env object so tests can pass their own.
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SERVER_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const REPO_ROOT = path.resolve(SERVER_ROOT, "..");

export function loadEnvFile() {
  dotenv.config({ path: path.join(SERVER_ROOT, ".env") });
}

// Why the shop must not start with these settings, or null. A typo like PAYMENTS=Live would otherwise run test payments and still mark orders paid.
export function configProblem(e) {
  if (e.PAYMENTS && e.PAYMENTS !== "test" && e.PAYMENTS !== "live")
    return `PAYMENTS must be "test" or "live", not "${e.PAYMENTS}".`;
  if (e.PAYMENTS !== "live") return null;
  if (!/^https:\/\//.test(e.PUBLIC_URL || ""))
    return "PAYMENTS=live needs PUBLIC_URL set to the real https address of the shop. Without it, people who pay are sent back to localhost.";
  if (!(e.ESEWA_PRODUCT_CODE && e.ESEWA_SECRET) && !e.KHALTI_SECRET_KEY)
    return "PAYMENTS=live needs the eSewa product code and secret, or the Khalti key.";
  return null;
}

export function loadConfig(env = process.env) {
  const port = Number(env.PORT) || 8787;
  const live = env.PAYMENTS === "live";
  const publicUrl = (env.PUBLIC_URL || `http://localhost:${port}`).replace(/\/$/, "");

  // eSewa ePay v2: developer.esewa.com.np/pages/Epay. The UAT code and key are eSewa's published test values.
  const esewa = {
    form: live
      ? "https://epay.esewa.com.np/api/epay/main/v2/form"
      : "https://rc-epay.esewa.com.np/api/epay/main/v2/form",
    status: live
      ? "https://esewa.com.np/api/epay/transaction/status/"
      : "https://rc.esewa.com.np/api/epay/transaction/status/",
    code: env.ESEWA_PRODUCT_CODE || (live ? "" : "EPAYTEST"),
    secret: env.ESEWA_SECRET || (live ? "" : "8gBm/:&EnhH.1/q"),
  };
  // Khalti ePayment (KPG-2): docs.khalti.com/khalti-epayment. Keys come from test-admin.khalti.com (sandbox) or admin.khalti.com (live).
  const khalti = {
    api: live
      ? "https://khalti.com/api/v2/epayment/"
      : "https://dev.khalti.com/api/v2/epayment/",
    key: env.KHALTI_SECRET_KEY || "",
  };
  // Order emails go through Resend: resend.com/docs/api-reference/emails/send-email. All three settings are needed.
  const mail = {
    key: env.RESEND_API_KEY || "",
    from: env.MAIL_FROM || "",
    shop: env.ORDERS_TO || "",
  };
  mail.on = Boolean(mail.key && mail.from && mail.shop);

  const methods = [
    esewa.code && esewa.secret && "esewa",
    khalti.key && "khalti",
  ].filter(Boolean);

  return {
    port,
    live,
    test: !live,
    publicUrl,
    clientOrigin: env.CLIENT_ORIGIN || "",
    mongodbUri: env.MONGODB_URI || "mongodb://127.0.0.1:27017/laalihills",
    orderStoreMode: (env.ORDER_STORE || "").trim().toLowerCase(),
    isProduction: env.NODE_ENV === "production",
    esewa,
    khalti,
    mail,
    methods,
    distDir: env.DIST_DIR || path.join(REPO_ROOT, "client", "dist"),
  };
}
