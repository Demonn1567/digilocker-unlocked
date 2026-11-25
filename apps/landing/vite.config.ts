import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

// "@" resolves into the prototype so the landing page renders the real product components
// (document cards, guilloché, seal) instead of screenshots.
export default defineConfig({
  base: process.env.LANDING_BASE ?? "/",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL("../prototype/src", import.meta.url)) } },
  build: { target: "es2022", cssCodeSplit: true },
});
