import express from "express";
import fs from "node:fs";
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

// Text files can be sent pre-compressed (the build writes .br and .gz beside each one).
const TEXT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

const IMMUTABLE = /^\/assets\/[A-Za-z0-9_.-]+-[\w-]{8,}\.(?:js|css)$/;

function cacheFor(relPath) {
  if (IMMUTABLE.test(relPath)) return "public, max-age=31536000, immutable";
  if (relPath.startsWith("/assets/")) return "public, max-age=86400";
  if (relPath.startsWith("/fonts/")) return "public, max-age=2592000";
  return "no-cache";
}

export function staticRouter({ config }) {
  const router = express.Router();
  const distRoot = path.resolve(config.distDir);
  const shell = path.join(distRoot, "index.html");
  const cache = new Map();

  const searchOf = (req) => {
    const i = req.originalUrl.indexOf("?");
    return i < 0 ? "" : req.originalUrl.slice(i);
  };

  const read = (file) => {
    let body = cache.get(file);
    if (!body) {
      body = fs.readFileSync(file);
      cache.set(file, body);
    }
    return body;
  };

  // Send a text file, preferring a pre-compressed neighbour when the browser takes it.
  const sendText = (req, res, file, relPath) => {
    const type = TEXT_TYPES[path.extname(file).toLowerCase()] || "application/octet-stream";
    const accept = String(req.headers["accept-encoding"] || "");
    let encoding = null;
    let chosen = file;
    const candidates = [
      ["br", ".br"],
      ["gzip", ".gz"],
    ];
    for (const [name, ext] of candidates) {
      if (!new RegExp(`(^|,)\\s*${name}\\b`).test(accept)) continue;
      if (fs.existsSync(file + ext)) {
        encoding = name;
        chosen = file + ext;
        break;
      }
    }
    res.setHeader("Content-Type", type);
    res.setHeader("Cache-Control", cacheFor(relPath));
    res.setHeader("Vary", "Accept-Encoding");
    if (encoding) res.setHeader("Content-Encoding", encoding);
    res.send(read(chosen));
  };

  // Maybe the build-time packed text file. Returns false to let Express serve it normally.
  const sendPacked = (req, res, file, relPath) => {
    if (!TEXT_TYPES[path.extname(file).toLowerCase()]) return false;
    sendText(req, res, file, relPath);
    return true;
  };

  // Old .html links keep working; query (?pay=...) and hash (#...) survive the redirect.
  router.get(LEGACY, (req, res) => {
    const page = req.path.slice(1, -5);
    res.redirect(301, (page === "index" ? "/" : `/${page}`) + searchOf(req));
  });

  // Packed static text assets (JS, CSS, SVG, manifest, robots, sitemap).
  router.use((req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") return next();
    let rel;
    try {
      rel = decodeURIComponent(req.path);
    } catch {
      return next();
    }
    if (!TEXT_TYPES[path.extname(rel).toLowerCase()]) return next();
    const file = path.resolve(distRoot, `.${rel}`);
    if (!file.startsWith(distRoot + path.sep)) return next();
    let stat;
    try {
      stat = fs.statSync(file);
    } catch {
      return next();
    }
    if (!stat.isFile()) return next();
    sendPacked(req, res, file, rel);
  });

  // When the client is hosted separately, this process is API-only: do not fail on missing client files.
  if (!fs.existsSync(shell)) {
    router.get("/", (req, res) => {
      res.type("text/plain; charset=utf-8").send("Laali Hills API");
    });
    router.use((req, res) => {
      res.status(404).type("text/plain; charset=utf-8").send("Not found");
    });
    return router;
  }

  // Each clean route gets its own prerendered HTML (dist/<route>/index.html) when react-snap
  // has run, so crawlers and the first paint receive real content. Otherwise the SPA shell.
  for (const route of CLEAN_PAGES) {
    if (route === "/") continue;
    const prerendered = path.join(distRoot, route.slice(1), "index.html");
    router.get(route, (req, res) => {
      const file = fs.existsSync(prerendered) ? prerendered : shell;
      const rel = file === shell ? "/index.html" : `/${route.slice(1)}/index.html`;
      sendText(req, res, file, rel);
    });
  }

  router.use(express.static(distRoot, { index: false }));

  router.get("/", (req, res) => {
    sendText(req, res, shell, "/index.html");
  });

  router.use((req, res) => {
    res.status(404).type("text/plain; charset=utf-8").send("Not found");
  });

  return router;
}
