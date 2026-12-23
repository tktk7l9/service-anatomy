// Worker entry (wrangler.jsonc "main"). The logic is in src/lib/site-worker.ts.
// `npm run build` writes dist/, which wrangler uploads as static assets.
import imageOrigins from "./dist/image-origins.json";
import { serveSite, type AssetsBinding } from "./src/lib/site-worker";

const worker = {
  fetch: (request: Request, env: { ASSETS: AssetsBinding }): Promise<Response> =>
    serveSite(request, env.ASSETS, imageOrigins),
};

export default worker;
