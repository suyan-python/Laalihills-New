import { cpSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const root = path.dirname(fileURLToPath(import.meta.url));
const staticFiles = ["app.js", "site.js", "products.js", "favicon.ico"];

export default defineConfig({
  root,
  plugins: [
    react(),
    {
      name: "copy-shop-static-assets",
      closeBundle() {
        const output = path.join(root, "dist");
        cpSync(path.join(root, "assets"), path.join(output, "assets"), {
          recursive: true,
        });
        for (const file of staticFiles) {
          cpSync(path.join(root, file), path.join(output, file));
        }
      },
    },
  ],
  publicDir: false,
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: path.join(root, "index.html"),
        story: path.join(root, "our-story.html"),
        help: path.join(root, "help.html"),
        shipping: path.join(root, "shipping.html"),
        returns: path.join(root, "returns.html"),
        privacy: path.join(root, "privacy.html"),
        terms: path.join(root, "terms.html"),
      },
    },
  },
  server: {
    proxy: {
      "/api": "http://127.0.0.1:8787",
      "/pay": "http://127.0.0.1:8787",
    },
  },
});
