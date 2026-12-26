import { KujakuFillPatternsProvider } from "@/components/kujaku-ui/fill-patterns-provider"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { gettingStartedMessages } from "@/i18n/getting-started-messages"
import type { Locale } from "@/i18n/ui"
import { kujakuChartLineProps } from "@/lib/kujaku-ui/consts"
import { getTextEmphasisExamples } from "./examples-codes"

export function TextEmphasisTable({ locale }: { locale: Locale }) {
  const { example, textEmphasis } = gettingStartedMessages[locale]
  const rows = getTextEmphasisExamples(locale)
  const descriptions = {
    primary: textEmphasis.primary,
    accent: textEmphasis.accent,
    destructive: textEmphasis.destructive,
  }

  return (
    <Table
      aria-labelledby="text-emphasis"
      className="[&_td]:whitespace-normal [&_th]:whitespace-normal"
    >
      <TableHeader>
        <TableRow>
          <TableHead scope="col">{textEmphasis.classLabel}</TableHead>
          <TableHead scope="col">{textEmphasis.styleLabel}</TableHead>
          <TableHead scope="col">{example}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map(({ variant, className, sample }) => (
          <TableRow key={className}>
            <TableHead
              scope="row"
              className="h-auto py-2 font-normal wrap-anywhere"
            >
              {className}
            </TableHead>
            <TableCell>{descriptions[variant]}</TableCell>
            <TableCell>
              <span className={className}>{sample}</span>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

const fillPatterns = [
  "solid",
  "stripes-horizontal",
  "stripes-vertical",
  "stripes-up",
  "stripes-down",
  "dots-small",
  "dots-large",
  "dots-staggered",
]

export function FillPatternTable({ locale }: { locale: Locale }) {
  const guideMessages = gettingStartedMessages[locale]

  return (
    <KujakuFillPatternsProvider>
      <Table
        aria-label={guideMessages.fillTableLabel}
        className="[&_td]:whitespace-normal [&_th]:whitespace-normal"
      >
        <TableHeader>
          <TableRow>
            <TableHead scope="col">{guideMessages.svgClass}</TableHead>
            <TableHead scope="col">{guideMessages.htmlClass}</TableHead>
            <TableHead scope="col" className="text-center">
              {guideMessages.example}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {fillPatterns.map((pattern) => (
            <TableRow key={pattern}>
              <TableHead scope="row" className="h-auto py-2 wrap-anywhere">
                kujaku-fill-{pattern}
              </TableHead>
              <TableCell className="wrap-anywhere">
                kujaku-bg-{pattern}
              </TableCell>
              <TableCell>
                <span
                  aria-hidden="true"
                  className={`kujaku-bg-${pattern} mx-auto block h-6 w-12 border`}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </KujakuFillPatternsProvider>
  )
}

export function LinePresetTable({ locale }: { locale: Locale }) {
  const guideMessages = gettingStartedMessages[locale]
  const linePresets = [
    { series: "series1", style: guideMessages.solid },
    { series: "series2", style: guideMessages.dashed },
    { series: "series3", style: guideMessages.dotted },
    { series: "series4", style: guideMessages.dashDot },
  ] as const

  return (
    <Table
      aria-label={guideMessages.lineTableLabel}
      className="[&_td]:whitespace-normal [&_th]:whitespace-normal"
    >
      <TableHeader>
        <TableRow>
          <TableHead scope="col">{guideMessages.seriesPreset}</TableHead>
          <TableHead scope="col">{guideMessages.lineStyle}</TableHead>
          <TableHead scope="col" className="text-center">
            {guideMessages.example}
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {linePresets.map(({ series, style }) => {
          const preset = kujakuChartLineProps[series]
          const dashArray =
            "strokeDasharray" in preset ? preset.strokeDasharray : undefined
          const lineCap =
            "strokeLinecap" in preset ? preset.strokeLinecap : undefined

          return (
            <TableRow key={series}>
              <TableHead scope="row" className="h-auto py-2">
                {series}
              </TableHead>
              <TableCell>
                {style}
                {dashArray && (
                  <>
                    {" "}
                    ({dashArray}
                    {lineCap === "round" && guideMessages.roundCaps})
                  </>
                )}
              </TableCell>
              <TableCell>
                <svg
                  aria-hidden="true"
                  focusable="false"
                  className="mx-auto block"
                  width="48"
                  height="24"
                  viewBox="0 0 48 24"
                >
                  <line
                    x1="1"
                    y1="12"
                    x2="47"
                    y2="12"
                    stroke={preset.stroke}
                    strokeWidth={preset.strokeWidth}
                    strokeDasharray={dashArray}
                    strokeLinecap={lineCap}
                    className="forced-colors:stroke-[CanvasText]"
                  />
                </svg>
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}
