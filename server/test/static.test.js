import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { createApp } from "../src/app.js";
import { loadConfig } from "../src/config/env.js";
import { memoryOrderStore } from "../src/repositories/orderStore.js";

const quiet = { error() {}, warn() {}, log() {} };

async function withServer(app, fn) {
  const server = http.createServer(app);
  await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
  const origin = `http://127.0.0.1:${server.address().port}`;
  try {
    return await fn(origin);
  } finally {
    await new Promise((ok) => server.close(ok));
  }
}

function rawGet(origin, pathname, headers = {}) {
  return new Promise((resolve, reject) => {
    const req = http.get(origin + pathname, { headers }, (res) => {
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () =>
        resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }),
      );
    });
    req.on("error", reject);
  });
}

test("clean routes serve their prerendered HTML and fall back to the SPA shell", async (t) => {
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), "lh-dist-"));
  t.after(() => fs.rmSync(dist, { recursive: true, force: true }));
  fs.writeFileSync(path.join(dist, "index.html"), "<html><body>shell</body></html>");
  fs.mkdirSync(path.join(dist, "our-story"));
  fs.writeFileSync(
    path.join(dist, "our-story", "index.html"),
    "<html><body>prerendered story</body></html>",
  );
  const config = loadConfig({ PAYMENTS: "test", ORDER_STORE: "memory", DIST_DIR: dist });
  const app = createApp({ config, orderStore: memoryOrderStore(), logger: quiet });

  await withServer(app, async (origin) => {
    const story = await fetch(`${origin}/our-story`);
    assert.equal(story.status, 200);
    assert.match(await story.text(), /prerendered story/);

    const help = await fetch(`${origin}/help`);
    assert.equal(help.status, 200);
    assert.match(await help.text(), /shell/);

    const home = await fetch(`${origin}/`);
    assert.equal(home.status, 200);
    assert.match(await home.text(), /shell/);

    const missing = await fetch(`${origin}/assets/nope.js`);
    assert.equal(missing.status, 404);
  });
});

test("an API-only deploy without a client build answers instead of throwing", async (t) => {
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), "lh-empty-dist-"));
  t.after(() => fs.rmSync(dist, { recursive: true, force: true }));
  const config = loadConfig({ PAYMENTS: "test", ORDER_STORE: "memory", DIST_DIR: dist });
  const app = createApp({ config, orderStore: memoryOrderStore(), logger: quiet });

  await withServer(app, async (origin) => {
    const home = await fetch(`${origin}/`);
    assert.equal(home.status, 200);
    assert.match(await home.text(), /Laali Hills API/);

    const page = await fetch(`${origin}/our-story`);
    assert.equal(page.status, 404);

    const configRes = await fetch(`${origin}/api/config`);
    assert.equal(configRes.status, 200);
  });
});

test("pre-compressed text is sent with its encoding, and hashed assets keep a long cache", async (t) => {
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), "lh-dist-"));
  t.after(() => fs.rmSync(dist, { recursive: true, force: true }));
  fs.mkdirSync(path.join(dist, "assets"));
  const html = "<html><body>" + "word ".repeat(200) + "</body></html>";
  fs.writeFileSync(path.join(dist, "index.html"), html);
  fs.writeFileSync(path.join(dist, "index.html.br"), zlib.brotliCompressSync(html));
  fs.writeFileSync(path.join(dist, "index.html.gz"), zlib.gzipSync(html));
  fs.writeFileSync(path.join(dist, "assets", "index-AbCd1234.js"), "console.log('hi');");
  fs.writeFileSync(
    path.join(dist, "assets", "index-AbCd1234.js.br"),
    zlib.brotliCompressSync("console.log('hi');"),
  );

  const config = loadConfig({ PAYMENTS: "test", ORDER_STORE: "memory", DIST_DIR: dist });
  const app = createApp({ config, orderStore: memoryOrderStore(), logger: quiet });

  await withServer(app, async (origin) => {
    const br = await rawGet(origin, "/", { "Accept-Encoding": "gzip, br" });
    assert.equal(br.status, 200);
    assert.equal(br.headers["content-encoding"], "br");
    assert.equal(br.headers.vary, "Accept-Encoding");
    assert.equal(zlib.brotliDecompressSync(br.body).toString(), html);

    const gz = await rawGet(origin, "/", { "Accept-Encoding": "gzip" });
    assert.equal(gz.headers["content-encoding"], "gzip");
    assert.equal(zlib.gunzipSync(gz.body).toString(), html);

    const plain = await rawGet(origin, "/", { "Accept-Encoding": "identity" });
    assert.equal(plain.headers["content-encoding"], undefined);
    assert.equal(plain.body.toString(), html);

    const asset = await rawGet(origin, "/assets/index-AbCd1234.js", { "Accept-Encoding": "br" });
    assert.equal(asset.status, 200);
    assert.equal(asset.headers["content-encoding"], "br");
    assert.match(asset.headers["content-type"], /javascript/);
    assert.match(asset.headers["cache-control"], /immutable/);
  });
});
