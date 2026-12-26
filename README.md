# Kujaku UI

An accessible shadcn/ui registry for building **inclusive**, **barrier-free** websites.

**インクルーシブ**・**バリアフリー**なウェブサイトのための、shadcn/uiレジストリ。

<img src="./docs/assets/favicon-primary.svg" alt="" width="144" height="144">

---

Kujaku UI is a shadcn/ui theme that supports accessibility for people with color vision deficiencies. It includes light and dark palettes for Tailwind CSS v4, and works with both Latin and Japanese text.

Kujaku UIは、色覚の違いなど、見え方の多様性に対応したshadcn/uiテーマです。Tailwind CSS v4に対応し、ライトとダークのカラーパレットを備えています。アルファベットだけでなく、日本語にも対応しています。

- [Website in English](https://kujaku-ui.frsk.dev/)
- [Website in Japanese](https://kujaku-ui.frsk.dev/ja)

## Usage

### Getting Started

#### Initialize shadcn/ui with Kujaku

Initialize shadcn/ui with Kujaku's theme, then add the components.

```bash
npx shadcn@latest init furisake/kujaku-ui/base
npx shadcn@latest add button
```

Import and render the button in your project.

```tsx
import { Button } from "@/components/ui/button"

export function Example() {
  return <Button>Button</Button>
}
```

### Apply Kujaku to an existing project

If shadcn/ui is already configured, add the theme to update the CSS variables
used by your components.

```bash
npx shadcn@latest add furisake/kujaku-ui/theme --overwrite
```

### Reapply Kujaku code highlighting

Run the following command to restore Kujaku's code surfaces and `lib/highlighter.tsx`.
Existing `CodeBlock` and `useHighlightedCode` imports continue to work.

```bash
npx shadcn@latest add furisake/kujaku-ui/code-highlighting --overwrite
```

### Use fill patterns

`kujaku-fill-*` and `kujaku-bg-*` classes are available to apply paired fill patterns and colors to SVG and HTML elements.

> [!IMPORTANT]
> Wrap the components in `KujakuFillPatternsProvider` from
> `@/components/kujaku-ui/kujaku-fill-patterns-provider`.
>
> Use the `colorOverrides` prop to customize fill colors.

Both themes use the standard shadcn/ui chart tokens listed below.

| SVG fill class | HTML background class | Default chart color |
| --- | --- | --- |
| `kujaku-fill-solid` | `kujaku-bg-solid` | `--chart-1` |
| `kujaku-fill-stripes-horizontal` | `kujaku-bg-stripes-horizontal` | `--chart-4` |
| `kujaku-fill-stripes-vertical` | `kujaku-bg-stripes-vertical` | `--chart-5` |
| `kujaku-fill-stripes-up` | `kujaku-bg-stripes-up` | `--chart-3` |
| `kujaku-fill-stripes-down` | `kujaku-bg-stripes-down` | `--chart-1` |
| `kujaku-fill-dots-small` | `kujaku-bg-dots-small` | `--chart-2` |
| `kujaku-fill-dots-large` | `kujaku-bg-dots-large` | `--chart-4` |
| `kujaku-fill-dots-staggered` | `kujaku-bg-dots-staggered` | `--chart-5` |

Example:

```tsx
// This code is based on the example from the Shadcn documentation.
// See https://ui.shadcn.com/docs/components/base/chart for more details.
import { Bar, BarChart } from "recharts"

import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
import { KujakuFillPatternsProvider } from "@/components/kujaku-ui/kujaku-fill-patterns-provider"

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
}
```

### Use chart presets

Spread props from `@/lib/kujaku-ui/consts` onto Recharts components
to apply recommended styles

```tsx
import { Bar, Line } from "recharts"
import {
  kujakuChartBarProps,
  kujakuChartLineProps,
} from "@/lib/kujaku-ui/consts"

const projectsBar = <Bar dataKey="projects" {...kujakuChartBarProps} />
const completedLine = <Line dataKey="completed" {...kujakuChartLineProps.series2} />
```

| Series preset | Line style | Theme color |
| --- | --- | --- |
| `series1` | Solid | `--chart-1` |
| `series2` | Dashed (`5 3`) | `--chart-2` |
| `series3` | Dotted (`1 4` with round caps) | `--chart-3` |
| `series4` | Dash-dot (`6 3 1 3`) | `--chart-4` |

## Design principles

- Meet all applicable visual accessibility requirements together in each
  supported theme.
- Keep the interface stylish and visually cohesive.
- Design for a wide range of applications and use cases.
- Make it easy to install in new and existing projects.

## Requirements

The same implementation must meet every applicable requirement below and all
applicable WCAG 2.2 Level A and AA criteria for visual accessibility. Review
the affected pages and components in both light and dark themes before merging
a change. Each theme must pass every applicable check.

- **Color and meaning.** Give errors, required fields, selection, and status a
  visible cue that works without color. Use text, symbols, underlines, or other
  distinct visual cues as appropriate.
  [WCAG 1.4.1](https://www.w3.org/TR/WCAG22/#use-of-color)
- **Text contrast.** Use at least **4.5:1** contrast against the rendered
  background for ordinary text and **3:1** for large text (at least 18 pt or
  14 pt bold, or the equivalent for CJK fonts). Check the foreground and
  background together wherever the text appears, including interaction states.
  [WCAG 1.4.3](https://www.w3.org/TR/WCAG22/#contrast-minimum) ·
  [Digital Agency Design System](https://design.digital.go.jp/dads/foundations/color/accessibility/)
- **Non-text contrast.** Use at least **3:1** contrast against adjacent colors
  for the visual cues needed to identify enabled controls, their states, and
  meaningful parts of graphics. Check required borders, icons, and focus
  indicators against the surfaces they touch.
  [WCAG 1.4.11](https://www.w3.org/TR/WCAG22/#non-text-contrast)
- **Keyboard focus.** Show a visible focus indicator on each keyboard-operable
  control. Tab through the page and check that sticky headers, footers, and
  overlays leave each focused control at least partly visible.
  [WCAG 2.4.7](https://www.w3.org/TR/WCAG22/#focus-visible) ·
  [WCAG 2.4.11](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum)
- **Text enlargement and reflow.** Keep text and controls usable at **200%**
  text size. At **320 CSS px** wide (equivalent to **400%** zoom from a
  1,280 CSS px viewport), keep vertically scrolling pages usable without
  horizontal page scrolling. Content such as data tables may scroll in two
  directions where its two-dimensional layout is essential.
  [WCAG 1.4.4](https://www.w3.org/TR/WCAG22/#resize-text) ·
  [WCAG 1.4.10](https://www.w3.org/TR/WCAG22/#reflow)
- **Text spacing.** Apply user spacing overrides together and check for clipped
  text, overlaps, or unusable controls. Test line height at **1.5×**, spacing
  after paragraphs at **2×**, letter spacing at **0.12×**, and word spacing at
  **0.16×** the font size, where each property applies to the writing system.
  [WCAG 1.4.12](https://www.w3.org/TR/WCAG22/#text-spacing)
- **Charts.** Make series distinguishable without relying on hue. Use direct
  labels where practical and add patterns, markers, borders, or gaps where
  needed. Provide an equivalent text description or accessible data table
  that conveys the chart's information.
  [UK Government Analysis Function chart color guidance](https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-colours-in-charts/)
- **Display settings.** Review the same controls, labels, and charts under
  color vision simulations and in forced colors mode. Verify that important
  cues and focus indicators stay visible in each case.
  [Chrome DevTools accessibility reference](https://developer.chrome.com/docs/devtools/accessibility/reference)

## Resources

- **Accessibility criteria.** The W3C standard defines success criteria for use
  of color (1.4.1), text contrast (1.4.3), non-text contrast (1.4.11), and
  keyboard focus visibility (2.4.7), and focused components that remain at
  least partly visible (2.4.11).
  [WCAG 2.2](https://www.w3.org/TR/WCAG22/) ·
  [WAIC Japanese translation](https://waic.jp/translations/WCAG22/)
- **Getting started.** The Digital Agency's illustrated guide introduces web
  accessibility with examples of text contrast and layout problems that can
  occur when users enlarge text.
  [Introduction to Web Accessibility Guidebook (Japanese)](https://www.digital.go.jp/resources/introduction-to-web-accessibility-guidebook)
- **Visual cues and layout.** W3C WAI's design tips show how to pair color with
  labels or symbols, distinguish interactive elements, and use headings and
  spacing to make pages easier to scan.
  [Designing for Web Accessibility](https://www.w3.org/WAI/tips/designing/) ·
  [Japanese translation](https://www.w3.org/WAI/tips/designing/ja)
- **Color palettes and UI states.** The Digital Agency Design System explains
  how to choose foreground and background pairs, check text and non-text
  contrast, and communicate status when users perceive colors differently.
  [Color accessibility (Japanese)](https://design.digital.go.jp/dads/foundations/color/accessibility/)
- **Contrast in color tokens.** The U.S. Web Design System assigns each palette
  color a lightness grade and uses the difference between grades to select
  foreground and background pairs that meet text contrast targets.
  [USWDS Using color](https://designsystem.digital.gov/design-tokens/color/overview/#color-and-accessibility)
- **Keyboard focus styles.** The GOV.UK Design System shows how a two-color
  indicator helps focus stand out on light and dark backgrounds, with examples
  for links, text inputs, radio buttons, and checkboxes.
  [Understanding focus state styles](https://design-system.service.gov.uk/get-started/focus-states/)
- **Zoom and text spacing.** These W3C explanations show how layouts can reflow
  at narrow widths or high zoom, and how to keep text and controls usable when
  users override line, paragraph, letter, or word spacing.
  [Understanding Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) ·
  [Understanding Text Spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html)
- **Accessible charts.** The UK Government Analysis Function explains how to
  choose palettes by data type, label series directly, and use borders or gaps
  to distinguish neighboring chart elements.
  [UK Government Analysis Function chart color guidance](https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-colours-in-charts/)
- **Dashboard palettes.** The Digital Agency's guide shows how to assign colors
  to chart series and status indicators while accounting for contrast and
  color vision differences.
  [Dashboard color palettes (Japanese)](https://www.digital.go.jp/resources/dashboard-guidebook/color-palette)
- **Manual review.** W3C WAI's introductory checks explain how to review text
  contrast, visible focus during keyboard navigation, and whether content stays
  usable when enlarged.
  [Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/)
- **Browser inspection.** Chrome DevTools documents how to inspect text contrast
  and preview color vision deficiencies, light and dark color schemes, and
  forced colors.
  [Chrome DevTools accessibility reference](https://developer.chrome.com/docs/devtools/accessibility/reference)

## Development

Run `npm run build` in this repository to build the showcase and generate the
shadcn registry. Commit the regenerated root `registry.json` with changes to
the theme or registry configuration. The GitHub install commands read that
file and its referenced source files from the repository's default branch.

Deploy `dist/` to publish the HTTP catalog at `/r/registry.json` and its
individual items under `/r/`.

Run `npm run dev` to start the development server and access to `http://localhost:4321`.

### Key points in `components.json`

- `menuAccent: "bold"` records the stronger menu highlight in the base registry.
- `menuColor: "default"` keeps menu surfaces opaque so the page behind them cannot affect contrast.

### Key points in `global.css`

The `base` and `theme` registry items are generated from
`src/styles/global.css`. The rules each item ships apply to the same elements
and states with the same CSS specificity and cascade behavior as the
corresponding rules in the source stylesheet.

See the comments in `global.css` for more details.
