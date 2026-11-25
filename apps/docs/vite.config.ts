import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

// "@" points into the prototype so the documents reuse the real brand components;
// "@research" and "@docs" expose the data files the report and deck are generated from.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@research": fileURLToPath(new URL("../../research", import.meta.url)),
      "@repo-docs": fileURLToPath(new URL("../../docs", import.meta.url)),
      "@local": fileURLToPath(new URL("./src", import.meta.url)),
      "@": fileURLToPath(new URL("../prototype/src", import.meta.url)),
    },
  },
  server: { fs: { allow: ["../.."] } },
});
