import type { APIRoute } from "astro"

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error("Set Astro's site URL to generate robots.txt.")
  }

  const sitemapUrl = new URL("/sitemap.xml", site)

  return new Response(
    `User-agent: *\nAllow: /\nSitemap: ${sitemapUrl.href}\n`,
    {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    }
  )
}
