import express from "express";
import { createMailer } from "./services/emailService.js";
import { createOrderService } from "./services/orderService.js";
import { createPaymentService } from "./services/paymentService.js";
import { securityHeaders, handleJsonError } from "./middleware/security.js";
import { apiRouter } from "./routes/api.js";
import { payRouter } from "./routes/pay.js";
import { staticRouter } from "./routes/static.js";

// No database connection or listen() here: the entry point and tests decide how to wire those.
export function createApp({ config, orderStore, fetchImpl = globalThis.fetch, logger = console }) {
  const mailer = createMailer({ config, store: orderStore, fetchImpl, logger });
  const orderService = createOrderService({ config, store: orderStore, mailer, fetchImpl, logger });
  const paymentService = createPaymentService({ config, store: orderStore, orderService, fetchImpl });

  const app = express();
  app.disable("x-powered-by");
  app.use(securityHeaders);
  app.use("/api", apiRouter({ config, paymentService }));
  app.use("/pay", payRouter({ paymentService }));
  app.use(staticRouter({ config }));
  app.use(handleJsonError);
  app.use((err, req, res, next) => {
    logger.error(err);
    res.status(500).json({
      error: "Something went wrong on our side. Your bag is safe; please try again.",
    });
  });

  app.locals.services = { mailer, orderService, paymentService, orderStore, config };
  return app;
}
