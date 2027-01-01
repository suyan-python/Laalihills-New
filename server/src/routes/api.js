import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";

export function apiRouter({ config, paymentService }) {
  const router = express.Router();
  router.use(
    cors({
      origin: config.clientOrigin
        ? config.clientOrigin
            .split(",")
            .map((s) => s.trim().replace(/\/$/, ""))
            .filter(Boolean)
        : false,
    }),
  );
  router.use(express.json({ limit: "20kb" }));

  router.get("/config", (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.json({ methods: config.methods, qr: config.payQr });
  });

  router.post(
    "/checkout",
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 60,
      standardHeaders: "draft-7",
      legacyHeaders: false,
      message: { error: "Too many tries. Please wait a moment and try again." },
    }),
    async (req, res, next) => {
      try {
        const [code, out] = await paymentService.checkout(req.body || {});
        res.setHeader("Cache-Control", "no-store");
        res.status(code).json(out);
      } catch (err) {
        next(err);
      }
    },
  );

  return router;
}
