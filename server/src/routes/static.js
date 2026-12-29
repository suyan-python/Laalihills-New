import express from "express";
import path from "node:path";

export const CLEAN_PAGES = [
  "/",
  "/our-story",
  "/help",
  "/shipping",
  "/returns",
  "/privacy",
  "/terms",
];
const LEGACY = /^\/(index|our-story|help|shipping|returns|privacy|terms)\.html$/;

export function staticRouter({ config }) {
  const router = express.Router();
  const searchOf = (req) => {
    const i = req.originalUrl.indexOf("?");
    return i < 0 ? "" : req.originalUrl.slice(i);
  };

  // Old .html links keep working; query (?pay=...) and hash (#...) survive the redirect.
  router.get(LEGACY, (req, res) => {
    const page = req.path.slice(1, -5);
    res.redirect(301, (page === "index" ? "/" : `/${page}`) + searchOf(req));
  });

  // React Router handles all clean routes from the single built index.html.
  for (const route of CLEAN_PAGES) {
    if (route === "/") continue;
    router.get(route, (req, res, next) => {
      res.setHeader("Cache-Control", "no-cache");
      res.sendFile(path.join(config.distDir, "index.html"), (err) => {
        if (err) next();
      });
    });
  }

  router.use(express.static(config.distDir, { index: false }));

  router.get("/", (req, res, next) => {
    res.setHeader("Cache-Control", "no-cache");
    res.sendFile(path.join(config.distDir, "index.html"), (err) => {
      if (err) next();
    });
  });

  router.use((req, res) => {
    res.status(404).type("text/plain; charset=utf-8").send("Not found");
  });

  return router;
}
