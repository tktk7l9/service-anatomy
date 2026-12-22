import type { APIRoute } from "astro";
import { ALL_ARTICLES } from "@/engine/articles";
import { buildAnatomyExport } from "@/engine/articles/export";
import { BASE_URL } from "@/engine/site";

// Public endpoint for the structured data of all articles (anatomy scores, tech stack, sources).
// Intended for developers to cite and aggregate, so the Worker allows any origin to read it
// (src/lib/site-worker.ts). generatedAt is the build date; articles only change per deploy, so it
// matches what is served.
export const GET: APIRoute = () =>
  Response.json(buildAnatomyExport(ALL_ARTICLES, BASE_URL, new Date().toISOString().slice(0, 10)));
