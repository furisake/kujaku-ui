import type { APIRoute } from "astro"

import { languages, navigation, type Route } from "@/i18n/ui"
import { getTranslatedPath, isLocale } from "@/i18n/utils"

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error("Set Astro's site URL to generate the sitemap.")
  }

  const routes: Route[] = ["", ...navigation.map(({ path }) => path)]
  const entries = Object.keys(languages)
    .filter(isLocale)
    .flatMap((locale) =>
      routes.map((route) => {
        const url = new URL(getTranslatedPath(route, locale), site)
        return `  <url><loc>${url.href}</loc></url>`
      })
    )

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
  ].join("\n")

  return new Response(`${xml}\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  })
}
