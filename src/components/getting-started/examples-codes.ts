import { gettingStartedMessages } from "@/i18n/getting-started-messages"
import type { Locale } from "@/i18n/ui"

export const initializeCommand =
  "npx shadcn@latest init furisake/kujaku-ui/base"
export const applyThemeCommand =
  "npx shadcn@latest add furisake/kujaku-ui/theme --overwrite"
export const addButtonCommand = "npx shadcn@latest add button"

export function getTextEmphasisExamples(locale: Locale) {
  const { textEmphasis } = gettingStartedMessages[locale]
  return [
    {
      variant: "primary",
      className: "kujaku-text-emphasis-primary",
      sample: textEmphasis.primaryExample,
    },
    {
      variant: "accent",
      className: "kujaku-text-emphasis-accent",
      sample: textEmphasis.accentExample,
    },
    {
      variant: "destructive",
      className: "kujaku-text-emphasis-destructive",
      sample: textEmphasis.destructiveExample,
    },
  ] as const
}

export function getTextEmphasisExampleCode(locale: Locale) {
  const [primary, accent, destructive] = getTextEmphasisExamples(locale)
  const { registrationHeading, emailRequired } =
    gettingStartedMessages[locale].textEmphasis
  const [beforeEmail, emailAddress, afterEmail] = emailRequired

  return `<h1 className="${primary.className}">${registrationHeading}</h1>
<p>
  ${beforeEmail}<span className="${accent.className}">${emailAddress}</span>${afterEmail}
</p>
{!email && (
  <p>
    <span className="${destructive.className}">
      ${destructive.sample}
    </span>
  </p>
)}`
}

export const chartFillExample = `// This code is based on the example from the Shadcn documentation.
// See https://ui.shadcn.com/docs/components/base/chart for more details.
import { Bar, BarChart } from "recharts"

import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { KujakuFillPatternsProvider } from "@/components/kujaku-ui/kujaku-fill-patterns-provider"

const data = [{ value: 12 }, { value: 18 }, { value: 15 }]

const chartConfig = {
  value: { label: "Project count", color: "var(--chart-2)" },
}

export function MyChart() {
  return (
    <KujakuFillPatternsProvider colorOverrides={{ "stripes-up": "var(--chart-2)" }}>
      <ChartContainer config={chartConfig}>
        <BarChart data={data}>
          <Bar dataKey="value" className="kujaku-fill-stripes-up" />
          <ChartTooltip content={<ChartTooltipContent />} />
        </BarChart>
      </ChartContainer>
      <p>
        <span
          aria-hidden="true"
          className="kujaku-bg-stripes-up me-2 inline-block size-4"
        />
        Project count
      </p>
    </KujakuFillPatternsProvider>
  )
}`

export const chartPresetsExample = `import { Bar, Line } from "recharts"
import {
  kujakuChartBarProps,
  kujakuChartLineProps,
} from "@/lib/kujaku-ui/consts"

const projectsBar = <Bar dataKey="projects" {...kujakuChartBarProps} />
const completedLine = <Line dataKey="completed" {...kujakuChartLineProps.series2} />`
