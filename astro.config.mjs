// @ts-check

import { copyFile, mkdir, readFile } from "node:fs/promises"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"
import react from "@astrojs/react"

const licenseFiles = new Map([
  ["licenses/kujaku.txt", "./LICENSE"],
  ["licenses/astro.txt", "./node_modules/astro/LICENSE"],
  [
    "licenses/biz-udpgothic.txt",
    "./node_modules/@fontsource/biz-udpgothic/LICENSE",
  ],
  [
    "licenses/biz-udpmincho.txt",
    "./node_modules/@fontsource/biz-udpmincho/LICENSE",
  ],
  ["licenses/shiki-themes.txt", "./node_modules/@shikijs/themes/LICENSE"],
  ["licenses/tailwindcss.txt", "./node_modules/tailwindcss/LICENSE"],
  ["licenses/tw-animate-css.txt", "./node_modules/tw-animate-css/LICENSE"],
])

const siteDomain =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL ||
  "kujaku-ui.frsk.dev"

// https://astro.build/config
export default defineConfig({
  site: `https://${siteDomain}`,
  markdown: {
    // Requirement 2. Markdown code blocks use a high-contrast palette against their own background.
    shikiConfig: { theme: "github-dark-high-contrast" },
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      license: { fileName: "licenses/bundled-dependencies.md" },
    },
  },
  integrations: [
    react(),
    {
      name: "distribution-licenses",
      hooks: {
        "astro:server:setup": ({ server }) => {
          server.middlewares.use(async (request, response, next) => {
            const path = request.url?.split("?", 1)[0].slice(1)
            const source = path && licenseFiles.get(path)
            if (
              !source ||
              (request.method !== "GET" && request.method !== "HEAD")
            ) {
              return next()
            }

            try {
              const license = await readFile(new URL(source, import.meta.url))
              response.setHeader("Content-Type", "text/plain; charset=utf-8")
              response.end(license)
            } catch (error) {
              next(error)
            }
          })
        },
        "astro:build:done": async ({ dir }) => {
          await mkdir(new URL("licenses/", dir), { recursive: true })
          // Vite's report covers JavaScript chunks. Astro also inlines runtime
          // code and publishes CSS and fonts as assets.
          await Promise.all(
            Array.from(licenseFiles, ([destination, source]) =>
              copyFile(
                new URL(source, import.meta.url),
                new URL(destination, dir)
              )
            )
          )
        },
      },
    },
  ],
})
