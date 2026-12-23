import type { APIRoute } from "astro";
import { siteImage } from "@/og/site-image";

export const GET: APIRoute = () => siteImage();
