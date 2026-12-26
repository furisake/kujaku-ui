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
  ["solid", "--chart-1"],
  ["stripes-horizontal", "--chart-4"],
  ["stripes-vertical", "--chart-5"],
  ["stripes-up", "--chart-3"],
  ["stripes-down", "--chart-1"],
  ["dots-small", "--chart-2"],
  ["dots-large", "--chart-4"],
  ["dots-staggered", "--chart-5"],
]

export function FillPatternTable({ locale }: { locale: Locale }) {
  const guideMessages = gettingStartedMessages[locale]

  return (
    <Table
      aria-label={guideMessages.fillTableLabel}
      className="[&_td]:whitespace-normal [&_th]:whitespace-normal"
    >
      <TableHeader>
        <TableRow>
          <TableHead scope="col">{guideMessages.svgClass}</TableHead>
          <TableHead scope="col">{guideMessages.htmlClass}</TableHead>
          <TableHead scope="col">{guideMessages.chartColor}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {fillPatterns.map(([pattern, color]) => (
          <TableRow key={pattern}>
            <TableHead scope="row" className="h-auto py-2">
              kujaku-fill-{pattern}
            </TableHead>
            <TableCell>kujaku-bg-{pattern}</TableCell>
            <TableCell>{color}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export function LinePresetTable({ locale }: { locale: Locale }) {
  const guideMessages = gettingStartedMessages[locale]
  const linePresets = [
    { series: "series1", style: guideMessages.solid, color: "--chart-1" },
    {
      series: "series2",
      style: guideMessages.dashed,
      dashArray: "5 3",
      color: "--chart-2",
    },
    {
      series: "series3",
      style: guideMessages.dotted,
      dashArray: "1 4",
      detail: guideMessages.roundCaps,
      color: "--chart-3",
    },
    {
      series: "series4",
      style: guideMessages.dashDot,
      dashArray: "6 3 1 3",
      color: "--chart-4",
    },
  ]

  return (
    <Table
      aria-label={guideMessages.lineTableLabel}
      className="[&_td]:whitespace-normal [&_th]:whitespace-normal"
    >
      <TableHeader>
        <TableRow>
          <TableHead scope="col">{guideMessages.seriesPreset}</TableHead>
          <TableHead scope="col">{guideMessages.lineStyle}</TableHead>
          <TableHead scope="col">{guideMessages.themeColor}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {linePresets.map(({ series, style, dashArray, detail, color }) => (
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
                  {detail})
                </>
              )}
            </TableCell>
            <TableCell>{color}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
