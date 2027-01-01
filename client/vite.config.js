import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const clientRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: clientRoot,
  publicDir: path.join(clientRoot, "public"),

  plugins: [react(), tailwindcss()],

  build: {
    outDir: path.join(clientRoot, "dist"),
    emptyOutDir: true,
    target: "es2020",
    reportCompressedSize: false,
    modulePreload: { polyfill: false },
    manifest: true,
    rollupOptions: {
      input: path.join(clientRoot, "index.html"),
    },
  },

  server: {
    port: 5174,
    strictPort: false,
    host: "0.0.0.0",

    fs: {
      allow: [path.resolve(clientRoot, "..")],
    },

    warmup: {
      clientFiles: [
        "src/main.jsx",
        "src/App.jsx",
        "src/components/layout/AppLayout.jsx",
        "src/pages/HomePage.jsx",
        "src/components/home/HeroSection.jsx",
      ],
    },

    proxy: {
      "/api": "http://127.0.0.1:8787",
      "/pay": "http://127.0.0.1:8787",
    },
  },

  optimizeDeps: {
    include: ["react", "react-dom/client", "react-router-dom"],
  },
});
