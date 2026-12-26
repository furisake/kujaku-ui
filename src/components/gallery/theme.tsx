import { galleryMessages } from "@/i18n/gallery-messages"
import { useDemoTranslations } from "@/i18n/utils"
import { ExampleCard } from "./example-card"

const palette = [
  "background",
  "foreground",
  "primary",
  "secondary",
  "muted",
  "accent",
  "destructive",
  "border",
  "chart-1",
  "chart-2",
  "chart-3",
  "chart-4",
  "chart-5",
]

export function Theme() {
  const messages = useDemoTranslations(galleryMessages)
  const emphasisExamples = [
    ["kujaku-text-emphasis-primary", messages.emphasisPrimary],
    ["kujaku-text-emphasis-accent", messages.emphasisAccent],
    ["kujaku-text-emphasis-destructive", messages.emphasisDestructive],
  ] as const

  return (
    <>
      <ExampleCard id="color" name={messages.colorPalette} wide>
        <ul
          lang="en"
          className="col-span-full grid grid-cols-[repeat(auto-fit,minmax(min(100%,7rem),1fr))] gap-3"
        >
          {palette.map((color) => (
            <li
              key={color}
              className="grid content-start gap-1 text-xs wrap-anywhere text-muted-foreground capitalize"
            >
              <span
                className="h-7 rounded-sm border"
                style={{ backgroundColor: `var(--${color})` }}
                aria-hidden="true"
              />
              {color.replaceAll("-", " ")}
            </li>
          ))}
        </ul>
      </ExampleCard>
      <ExampleCard id="text-emphasis" name={messages.textEmphasis}>
        <ul className="grid gap-3">
          {emphasisExamples.map(([className, text]) => (
            <li key={className}>
              <span className="mb-1 block font-mono text-xs wrap-anywhere text-muted-foreground">
                {className}
              </span>
              <span className={className}>{text}</span>
            </li>
          ))}
          <li>
            <span className="mb-1 block font-mono text-xs wrap-anywhere text-muted-foreground">
              &lt;code&gt;
            </span>
            <code>node hello.js</code>
          </li>
        </ul>
      </ExampleCard>
    </>
  )
}
