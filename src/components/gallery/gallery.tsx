import { galleryMessages } from "@/i18n/gallery-messages"
import { Theme } from "./theme"
import { DisplayAndFeedback } from "./display-and-feedback"
import { InputsAndControls } from "./inputs-and-controls"
import { LayoutAndNavigation } from "./layout-and-navigation"
import { MenusAndOverlays } from "./menus-and-overlays"
import type { ReactNode } from "react"
import { DemoLocale } from "@/i18n/utils"
import type { Locale } from "@/i18n/ui"

export function Gallery({
  locale,
  code,
  highlightedCode,
}: {
  locale: Locale
  code: string
  highlightedCode: string
}) {
  const sections = [
    { name: "theme", content: <Theme /> },
    { name: "inputsAndControls", content: <InputsAndControls /> },
    {
      name: "displayAndFeedback",
      content: (
        <DisplayAndFeedback code={code} highlightedCode={highlightedCode} />
      ),
    },
    { name: "layoutAndNavigation", content: <LayoutAndNavigation /> },
    { name: "menusAndOverlays", content: <MenusAndOverlays /> },
  ] as const

  return (
    <DemoLocale.Provider value={locale}>
      <div className="grid gap-8" id="components">
        {sections.map(({ name, content }) => (
          <GallerySection
            key={name}
            id={
              name === "layoutAndNavigation"
                ? "layout-and-navigation"
                : undefined
            }
            name={galleryMessages[locale][name]}
          >
            {content}
          </GallerySection>
        ))}
      </div>
    </DemoLocale.Provider>
  )
}

function GallerySection({
  id,
  name,
  children,
}: {
  id?: string
  name: string
  children: ReactNode
}) {
  return (
    <section>
      <h2 id={id} tabIndex={id ? -1 : undefined} className="mb-3">
        {name}
      </h2>
      <div className="grid gap-3.5 min-[701px]:grid-cols-2 lg:grid-cols-3">
        {children}
      </div>
    </section>
  )
}
