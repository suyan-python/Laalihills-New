import express from "express";

// Relative Location: in dev these return through Vite's /pay proxy, so /?pay=... lands on the dev site;
// in production Express serves the built site on the same origin.
export function payRouter({ paymentService }) {
  const router = express.Router();
  const queryOf = (req) => new URLSearchParams(req.originalUrl.split("?")[1] || "");
  router.use((req, res, next) => {
    res.setHeader("Cache-Control", "no-store");
    next();
  });

  router.get("/esewa/return", async (req, res, next) => {
    try {
      res.redirect(303, await paymentService.esewaReturn(queryOf(req)));
    } catch (err) {
      next(err);
    }
  });
  router.get("/esewa/cancelled", (req, res) => {
    res.redirect(303, "/?pay=cancelled");
  });
  router.get("/khalti/return", async (req, res, next) => {
    try {
      res.redirect(303, await paymentService.khaltiReturn(queryOf(req)));
    } catch (err) {
      next(err);
    }
  });

  return router;
}
