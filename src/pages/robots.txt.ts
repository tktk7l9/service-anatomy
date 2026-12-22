import type { APIRoute } from "astro";
import { buildRobots } from "@/engine/seo/robots";

export const GET: APIRoute = () => new Response(buildRobots());
