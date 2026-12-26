import { createContext, useContext } from "react"
import {
  defaultLang,
  languages,
  layoutMessages,
  navigation,
  type Locale,
  type Route,
} from "./ui"

const japanesePrefix = "ja"

export function isLocale(value: string): value is Locale {
  return Object.hasOwn(languages, value)
}

/** Japanese routes use a prefix. The site default uses the root. */
export function getLangFromUrl(url: URL): Locale {
  const [, firstSegment] = url.pathname.split("/")
  return firstSegment === japanesePrefix ? "ja" : defaultLang
}

/** Read the shared UI dictionary and fall back to the default language for missing keys. */
export function useTranslations(locale: Locale) {
  const base = layoutMessages[defaultLang]
  const localized: Partial<typeof base> = layoutMessages[locale]
  return { ...base, ...localized }
}

/** Return the shared route slug, with an empty string representing the home page. */
export function getRouteFromUrl(url: URL): Route {
  const [, ...parts] = url.pathname.split("/")
  const routeParts = parts[0] === japanesePrefix ? parts.slice(1) : parts
  const slug = routeParts.join("/").replace(/\/$/, "")
  return navigation.find(({ path }) => path === slug)?.path ?? ""
}

/** Keep the route slug unchanged when building a URL for another language. */
export function getTranslatedPath(route: Route, locale: Locale) {
  const prefix = locale === japanesePrefix ? `/${japanesePrefix}` : ""
  return route ? `${prefix}/${route}/` : `${prefix}/`
}

export function useTranslatedPath(locale: Locale) {
  return (route: Route = "", target: Locale = locale) =>
    getTranslatedPath(route, target)
}

/** Demo islands receive their locale from Astro and share it with nested React components. */
export const DemoLocale = createContext<Locale>("en")

export function useDemoLocale() {
  return useContext(DemoLocale)
}

/** Select the locale's messages from a dictionary whose keys are shared across languages. */
export function useDemoTranslations<
  Dictionary extends Record<Locale, Record<string, string>>,
>(dictionary: Dictionary): Dictionary[Locale] {
  return dictionary[useDemoLocale()]
}
