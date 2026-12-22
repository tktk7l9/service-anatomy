#!/usr/bin/env node
// Fails the build when a route is not fully prerendered. The production Worker has no Next server
// (src/lib/prerendered-worker.ts), so such a route would work in `next dev` and `next start` and
// answer 503 in production. Runs at the end of `npm run build`, which Workers Builds also uses.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

/** Returns one message per problem (empty when every route is served from the build output). */
export function findDynamicRoutes({ appPathRoutes, prerender, serverActions }) {
  const problems = [];
  const prerendered = new Set(
    Object.entries(prerender.routes).map(([path, route]) => route.srcRoute ?? path),
  );
  for (const route of new Set(Object.values(appPathRoutes))) {
    if (!prerendered.has(route)) problems.push(`${route}: rendered per request`);
  }
  for (const [route, { fallback }] of Object.entries(prerender.dynamicRoutes)) {
    if (fallback !== false) problems.push(`${route}: set dynamicParams = false`);
  }
  for (const [path, route] of Object.entries(prerender.routes)) {
    if (route.initialRevalidateSeconds !== false) problems.push(`${path}: uses revalidation`);
  }
  if (Object.keys(serverActions).length > 0) problems.push("Server Actions are not supported");
  return problems;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const read = (file) => JSON.parse(readFileSync(join(".next", file), "utf8"));
  const { node = {}, edge = {} } = read("server/server-reference-manifest.json");
  const problems = findDynamicRoutes({
    appPathRoutes: read("app-path-routes-manifest.json"),
    prerender: read("prerender-manifest.json"),
    serverActions: { ...node, ...edge },
  });
  if (problems.length > 0) {
    console.error("The production Worker serves prerendered routes only. Fix these:");
    for (const problem of problems) console.error(`  - ${problem}`);
    process.exit(1);
  }
  console.log("All routes are prerendered.");
}
