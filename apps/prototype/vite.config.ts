import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";
import { fileURLToPath, URL } from "node:url";

const base = process.env.PROTOTYPE_BASE ?? "/";

export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: false,
      includeAssets: ["favicon.svg", "apple-touch-icon.png"],
      manifest: {
        name: "DigiLocker, Unlocked (student concept)",
        short_name: "Unlocked",
        description:
          "Student concept redesign of DigiLocker. Not affiliated with MeitY, NeGD or DigiLocker.",
        theme_color: "#f8f6f1",
        background_color: "#f8f6f1",
        id: base + "m",
        display: "standalone",
        orientation: "portrait",
        start_url: base + "m",
        scope: base,
        lang: "en-IN",
        categories: ["productivity", "utilities"],
        shortcuts: [
          {
            name: "Get a document",
            short_name: "Get",
            url: base + "m/get",
            icons: [{ src: "icon-192.png", sizes: "192x192", type: "image/png" }],
          },
          {
            name: "Access & sharing",
            short_name: "Access",
            url: base + "m/access",
            icons: [{ src: "icon-192.png", sizes: "192x192", type: "image/png" }],
          },
          {
            name: "Academic IDs",
            short_name: "Academic",
            url: base + "m/academic",
            icons: [{ src: "icon-192.png", sizes: "192x192", type: "image/png" }],
          },
        ],
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        navigateFallback: base + "index.html",
        globPatterns: ["**/*.{js,css,html,svg,png,woff2}"],
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
