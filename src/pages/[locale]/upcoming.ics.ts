import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from "astro";
import { getDictionary } from "@/i18n/dictionaries";
import { BUILD_DATE } from "@/lib/build-date";
import { localizedPaths } from "@/lib/localized-paths";
import { upcomingCalendar } from "@/views/upcoming";

export const getStaticPaths = (() => localizedPaths()) satisfies GetStaticPaths;

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

// The Worker sets the Content-Type (src/lib/site-worker.ts): a prerendered file keeps only its body.
export const GET: APIRoute<Props> = async ({ props: { locale } }) =>
  new Response(upcomingCalendar(locale, await getDictionary(locale), BUILD_DATE));
