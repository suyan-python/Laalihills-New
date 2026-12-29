import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const clientRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: clientRoot,
  publicDir: path.join(clientRoot, "public"),
  plugins: [react()],
  build: {
    outDir: path.join(clientRoot, "dist"),
    emptyOutDir: true,
    rollupOptions: { input: path.join(clientRoot, "index.html") },
  },
  server: {
    port: 5174,
    host: "0.0.0.0",
    proxy: {
      "/api": "http://127.0.0.1:8787",
      "/pay": "http://127.0.0.1:8787",
    },
  },
});
