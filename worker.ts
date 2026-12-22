// Worker entry (wrangler.jsonc "main"). Uses the routing half of the OpenNext worker (redirects,
// headers, cache interception) and leaves out the Next server, which nothing on this fully
// prerendered site needs (src/lib/prerendered-worker.ts). Every HTML response then gets a
// per-request script nonce instead of script-src 'unsafe-inline', and every response's
// CDN-directed Cache-Control (s-maxage) is rewritten for browsers (src/lib/csp-nonce.ts).
// Static assets (/_next/static/*, public/) are served by Workers Assets before this runs.
// https://opennext.js.org/cloudflare/howtos/custom-worker

// Both files exist only after `opennextjs-cloudflare build`; wrangler resolves them when bundling.
// They are the ones .open-next/worker.js itself uses.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore -- missing in CI typecheck (no build yet), present locally after a build
import { runWithCloudflareRequestContext } from "./.open-next/cloudflare/init.js";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore -- same as above
import { handler } from "./.open-next/middleware/handler.mjs";
import { applyBrowserCacheControl, applyScriptNonce } from "./src/lib/csp-nonce";
import { servePrerendered } from "./src/lib/prerendered-worker";

type RunWithContext = (
  request: Request,
  env: unknown,
  ctx: unknown,
  run: () => Promise<Response>,
) => Promise<Response>;
type OpenNextHandler = (request: Request, env: unknown, ctx: unknown) => Promise<Response | Request>;

const worker = {
  async fetch(request: Request, env: unknown, ctx: unknown): Promise<Response> {
    const response = await (runWithCloudflareRequestContext as RunWithContext)(request, env, ctx, () =>
      servePrerendered(request, (routed) => (handler as OpenNextHandler)(routed, env, ctx)),
    );
    return applyScriptNonce(applyBrowserCacheControl(response));
  },
};

export default worker;
