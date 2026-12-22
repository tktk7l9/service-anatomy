import js from "@eslint/js";
import astro from "eslint-plugin-astro";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig([
  // Build output of Astro and wrangler, and the coverage report.
  globalIgnores(["dist/**", ".astro/**", ".wrangler/**", "coverage/**"]),
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  {
    // TypeScript already reports undefined names, and knows the browser and Node globals.
    files: ["**/*.{ts,tsx,astro}"],
    rules: { "no-undef": "off" },
  },
  {
    files: ["scripts/**/*.mjs"],
    rules: { "no-undef": "off" },
  },
]);
