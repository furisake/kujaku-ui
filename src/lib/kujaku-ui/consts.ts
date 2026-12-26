export const kujakuChartBarProps = {
  radius: 0,
} as const

export const kujakuChartLineProps = {
  series1: {
    strokeWidth: 2,
    stroke: "var(--chart-1)",
    dot: { r: 3, fill: "var(--chart-1)" },
  },
  series2: {
    strokeWidth: 2,
    strokeDasharray: "5 3",
    stroke: "var(--chart-2)",
    dot: { r: 3, fill: "var(--chart-2)" },
  },
  series3: {
    strokeWidth: 2,
    strokeDasharray: "1 4",
    strokeLinecap: "round",
    stroke: "var(--chart-3)",
    dot: { r: 3, fill: "var(--chart-3)" },
  },
  series4: {
    strokeWidth: 2,
    strokeDasharray: "6 3 1 3",
    stroke: "var(--chart-4)",
    dot: { r: 3, fill: "var(--chart-4)" },
  },
} as const
