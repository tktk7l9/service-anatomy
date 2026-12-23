import react from "@astrojs/react";
import { defineConfig } from "astro/config";
import { BASE_URL } from "./src/engine/site";

// Every page is prerendered into dist/ and served from Workers static assets by worker.ts.
export default defineConfig({
  site: BASE_URL,
  output: "static",
  trailingSlash: "never",
  build: {
    // /ja/about → dist/ja/about.html, served without a redirect at the URL without a slash.
    format: "file",
    // The CSP allows no inline style and no inline script (src/lib/csp.ts).
    inlineStylesheets: "never",
  },
  // React only renders the markup at build time: no component is hydrated, so none of it ships.
  integrations: [react()],
  // Fetches a page when its link is hovered, touched or focused. Fetching every link on screen sent
  // 224 requests from a scrolled /ja/articles and 344 from /ja/tech.
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  server: { port: 3000 },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
});
