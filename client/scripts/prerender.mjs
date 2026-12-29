// Pre-renders the built SPA routes with react-snap so crawlers and first paint
// get real HTML for every page instead of an empty #root. Then writes brotli
// and gzip copies of every text file so Express can send them already packed.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { run } = require("react-snap");

const clientRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(clientRoot, "dist");
const ROUTES = ["/", "/our-story", "/help", "/shipping", "/returns", "/privacy", "/terms"];
const TEXT_EXT = new Set([".html", ".js", ".mjs", ".css", ".svg", ".json", ".xml", ".txt", ".webmanifest"]);
const PAGE_SOURCE = {
  "/our-story": "src/pages/StoryPage.jsx",
  "/help": "src/pages/HelpPage.jsx",
  "/shipping": "src/pages/ShippingPage.jsx",
  "/returns": "src/pages/ReturnsPage.jsx",
  "/privacy": "src/pages/PrivacyPage.jsx",
  "/terms": "src/pages/TermsPage.jsx",
};

function findBrowser() {
  const candidates = [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  return candidates.find((file) => fs.existsSync(file)) || null;
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

// Server compresses nothing at request time: every text file gets .br and .gz
// neighbours here, once, during the build. Quality 10 is a good size/time balance.
function compressDist() {
  let count = 0;
  let before = 0;
  let after = 0;
  for (const file of walk(dist)) {
    const ext = path.extname(file).toLowerCase();
    if (!TEXT_EXT.has(ext)) continue;
    const src = fs.readFileSync(file);
    if (src.length < 256) continue;
    const br = zlib.brotliCompressSync(src, {
      params: {
        [zlib.constants.BROTLI_PARAM_QUALITY]: 10,
        [zlib.constants.BROTLI_PARAM_SIZE_HINT]: src.length,
      },
    });
    const gz = zlib.gzipSync(src, { level: 9 });
    fs.writeFileSync(`${file}.br`, br);
    fs.writeFileSync(`${file}.gz`, gz);
    count += 1;
    before += src.length;
    after += br.length;
  }
  console.log(
    `Packed ${count} text files: ${Math.round(before / 1024)} kB -> ${Math.round(after / 1024)} kB brotli.`,
  );
}

// Each split page chunk is discovered only after the main script starts. Add a
// modulepreload link to that route's HTML so the phone fetches both in parallel.
function injectRoutePreloads() {
  const viteDir = path.join(dist, ".vite");
  const manifestFile = path.join(viteDir, "manifest.json");
  if (fs.existsSync(manifestFile)) {
    const manifest = JSON.parse(fs.readFileSync(manifestFile, "utf8"));
    const filesFor = (key, seen = new Set()) => {
      const entry = manifest[key];
      if (!entry || seen.has(key)) return [];
      seen.add(key);
      const out = entry.file ? [entry.file] : [];
      for (const imported of entry.imports || []) out.push(...filesFor(imported, seen));
      return out;
    };
    for (const [route, source] of Object.entries(PAGE_SOURCE)) {
      const file = path.join(dist, route.slice(1), "index.html");
      if (!fs.existsSync(file)) continue;
      const entry = manifest[source];
      if (!entry) continue;
      const html = fs.readFileSync(file, "utf8");
      const tags = filesFor(source)
        .filter((f) => f.endsWith(".js") && !html.includes(`/${f}"`))
        .map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`)
        .filter((tag) => !html.includes(tag));
      if (!tags.length) continue;
      fs.writeFileSync(file, html.replace("</head>", `${tags.join("")}</head>`));
    }
  }
  fs.rmSync(viteDir, { recursive: true, force: true });
}

async function main() {
  if (!fs.existsSync(path.join(dist, "index.html"))) {
    throw new Error("No Vite build found in client/dist. Run vite build first.");
  }

  if (process.env.SKIP_PRERENDER === "1") {
    console.log("Prerender skipped (SKIP_PRERENDER=1). The SPA shell will be served for every route.");
    fs.rmSync(path.join(dist, ".vite"), { recursive: true, force: true });
    compressDist();
    return;
  }

  const browser = findBrowser();
  if (!browser) {
    throw new Error(
      "No Chrome or Edge found for prerendering. Install one, set PUPPETEER_EXECUTABLE_PATH, or set SKIP_PRERENDER=1.",
    );
  }

  process.chdir(clientRoot);
  console.log(`Prerendering ${ROUTES.length} routes with ${browser}`);

  await run({
    source: "dist",
    destination: "dist",
    include: ROUTES,
    crawl: false,
    concurrency: 4,
    port: Number(process.env.PRERENDER_PORT) || 45678,
    headless: true,
    puppeteerExecutablePath: browser,
    puppeteerArgs: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
      "--hide-scrollbars",
    ],
    puppeteerIgnoreHTTPSErrors: true,
    puppeteer: { cache: false },
    skipThirdPartyRequests: true,
    preconnectThirdParty: false,
    sourceMaps: false,
    removeBlobs: true,
    fixInsertRule: true,
    viewport: { width: 1280, height: 900 },
    userAgent: "ReactSnap",
  });

  // react-snap writes this SPA fallback copy into dist; the Express router does
  // the fallback itself, so keep the deployed folder clean.
  fs.rmSync(path.join(dist, "200.html"), { force: true });
  injectRoutePreloads();

  for (const route of ROUTES) {
    const file = route === "/" ? path.join(dist, "index.html") : path.join(dist, route.slice(1), "index.html");
    if (!fs.existsSync(file)) throw new Error(`Prerender missing for ${route}`);
    const html = fs.readFileSync(file, "utf8");
    if (!/<main[\s>]/i.test(html) || !/<h1[\s>]/i.test(html)) {
      throw new Error(`Prerendered HTML for ${route} has no rendered content`);
    }
  }
  compressDist();
  console.log(`Prerendered ${ROUTES.length} routes into client/dist.`);
}

main().catch((error) => {
  console.error(error && error.message ? error.message : error);
  process.exit(1);
});
