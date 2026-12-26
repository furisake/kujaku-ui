import { useId } from "react"
import type { CSSProperties, ReactNode } from "react"

const stripes = [
  { name: "stripes-horizontal", angle: 0 },
  { name: "stripes-vertical", angle: 90 },
  { name: "stripes-up", angle: -45 },
  { name: "stripes-down", angle: 45 },
] as const

const dots = [
  { name: "dots-small", size: 6, radius: 1.5, centers: [3] },
  { name: "dots-large", size: 10, radius: 2.75, centers: [5] },
  { name: "dots-staggered", size: 12, radius: 2, centers: [3, 9] },
] as const

type PatternName =
  "solid" | (typeof stripes)[number]["name"] | (typeof dots)[number]["name"]

const defaultPatternColors = {
  solid: "var(--chart-1)",
  "stripes-horizontal": "var(--chart-4)",
  "stripes-vertical": "var(--chart-5)",
  "stripes-up": "var(--chart-3)",
  "stripes-down": "var(--chart-1)",
  "dots-small": "var(--chart-2)",
  "dots-large": "var(--chart-4)",
  "dots-staggered": "var(--chart-5)",
} satisfies Record<PatternName, string>

export function KujakuFillPatternsProvider({
  children,
  color,
  colorOverrides,
}: {
  children: ReactNode
  color?: string
  colorOverrides?: Partial<Record<PatternName, string>>
}) {
  const id = useId()
  const getPatternColor = (name: PatternName) =>
    colorOverrides?.[name] ?? color ?? defaultPatternColors[name]
  const style = {
    "--kujaku-fill-color": getPatternColor("solid"),
    ...Object.fromEntries(
      [...stripes, ...dots].flatMap(({ name }) => [
        [`--kujaku-fill-${name}`, `url("#${id}-${name}")`],
        [
          `--kujaku-fill-${name}-ink`,
          `var(--kujaku-fill-forced-ink, ${getPatternColor(name)})`,
        ],
      ])
    ),
  } as CSSProperties

  return (
    <div data-slot="fill-patterns" style={style}>
      <svg
        aria-hidden="true"
        focusable="false"
        className="absolute"
        width="0"
        height="0"
      >
        <defs>
          {stripes.map(({ name, angle }) => (
            <pattern
              key={name}
              id={`${id}-${name}`}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform={`rotate(${angle})`}
            >
              <path
                d="M0 2h6"
                stroke={`var(--kujaku-fill-${name}-ink)`}
                strokeWidth="3"
              />
            </pattern>
          ))}
          {dots.map(({ name, size, radius, centers }) => (
            <pattern
              key={name}
              id={`${id}-${name}`}
              width={size}
              height={size}
              patternUnits="userSpaceOnUse"
              fill={`var(--kujaku-fill-${name}-ink)`}
            >
              {centers.map((center) => (
                <circle key={center} cx={center} cy={center} r={radius} />
              ))}
            </pattern>
          ))}
        </defs>
      </svg>
      {children}
    </div>
  )
}
