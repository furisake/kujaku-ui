import { dashboardMessages } from "@/i18n/dashboard-messages"
import { DemoLocale, useDemoLocale, useDemoTranslations } from "@/i18n/utils"
import type { Locale } from "@/i18n/ui"
import { japaneseCalendar } from "@/components/common/calendar-localization"
import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import { Chat } from "@/components/example/chat"
import { KujakuFillPatternsProvider } from "@/components/kujaku-ui/fill-patterns-provider"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { kujakuChartBarProps } from "@/lib/kujaku-ui/consts"

const members = [
  {
    name: "alexanderGrahamBell",
    role: "productDesigner",
    initials: "AB",
    color: "bg-chart-2",
    status: "active",
    badgeVariant: "default",
  },
  {
    name: "ryuzaburoShikiba",
    role: "productLead",
    initials: "RS",
    color: "bg-chart-4",
    status: "invited",
    badgeVariant: "outline",
  },
  {
    name: "helenKeller",
    role: "developer",
    initials: "HK",
    color: "bg-chart-5",
    status: "inviteExpired",
    badgeVariant: "destructive",
  },
] as const

const periods = {
  month: {
    label: "last30Days",
    total: 24680,
    growth: "+12.8%",
    dates: [
      "2026-05-01",
      "2026-05-03",
      "2026-05-05",
      "2026-05-07",
      "2026-05-10",
      "2026-05-12",
      "2026-05-14",
      "2026-05-18",
      "2026-05-21",
      "2026-05-24",
      "2026-05-27",
      "2026-05-30",
    ],
    series: [
      [22, 34],
      [36, 45],
      [30, 39],
      [47, 58],
      [41, 51],
      [51, 67],
      [42, 60],
      [61, 79],
      [54, 68],
      [61, 86],
      [68, 81],
      [75, 97],
    ],
  },
  quarter: {
    label: "last90Days",
    total: 68420,
    growth: "+18.4%",
    dates: [
      "2026-03-01",
      "2026-03-07",
      "2026-03-14",
      "2026-03-21",
      "2026-03-28",
      "2026-04-07",
      "2026-04-14",
      "2026-04-23",
      "2026-05-07",
      "2026-05-14",
      "2026-05-22",
      "2026-05-30",
    ],
    series: [
      [28, 40],
      [32, 48],
      [46, 52],
      [43, 48],
      [52, 59],
      [48, 65],
      [61, 70],
      [64, 78],
      [61, 74],
      [71, 83],
      [77, 92],
      [74, 98],
    ],
  },
} as const

const sampleDate = new Date(2026, 4, 18)
export function Dashboard({ locale }: { locale: Locale }) {
  return (
    <DemoLocale.Provider value={locale}>
      <DashboardContent />
    </DemoLocale.Provider>
  )
}

function DashboardContent() {
  const locale = useDemoLocale()
  const messages = useDemoTranslations(dashboardMessages)
  const revenueChart = {
    previous: { label: messages.previousPeriod, color: "var(--chart-3)" },
    current: { label: messages.currentPeriod, color: "var(--chart-1)" },
  }
  const revenueCurrency = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  })
  const compactRevenue = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
  })
  const revenueDate = new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  })
  const [period, setPeriod] = useState<keyof typeof periods>("month")
  const [date, setDate] = useState<Date | undefined>(sampleDate)
  const { total, growth, dates, series } = periods[period]
  // Derive the chart and its data table from the same selected period.
  const revenue = series.map(([previous, current], index) => ({
    date: revenueDate.format(new Date(dates[index])),
    previous: previous * 80,
    current: current * 80,
  }))

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 id="dashboard-heading">{messages.workspaceOverview}</h1>
          <p className="text-sm leading-prose text-muted-foreground">
            {messages.workspaceOverviewDescription}
          </p>
        </div>
        <NativeSelect
          aria-label={messages.revenuePeriod}
          value={period}
          onChange={(event) =>
            setPeriod(event.target.value === "quarter" ? "quarter" : "month")
          }
        >
          {Object.entries(periods).map(([key, { label }]) => (
            <NativeSelectOption key={key} value={key}>
              {messages[label]}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </div>

      <div className="grid gap-4 min-[701px]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card>
          <CardHeader>
            <CardTitle role="heading" aria-level={2}>
              {messages.totalRevenue}
            </CardTitle>
            <CardDescription>
              {messages.comparedToThePreviousPeriod}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <strong className="text-3xl font-semibold tracking-tight">
                {revenueCurrency.format(total)}
              </strong>
              <Badge variant="secondary">
                <ArrowUpRight aria-hidden="true" />
                {growth}
              </Badge>
            </div>
            <KujakuFillPatternsProvider
              colorOverrides={{
                "stripes-up": revenueChart.previous.color,
                solid: revenueChart.current.color,
              }}
            >
              <ChartContainer
                config={revenueChart}
                className="h-52 w-full"
                aria-label={messages.revenueByDateAndPeriod}
              >
                <BarChart accessibilityLayer data={revenue}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={false}
                    minTickGap={14}
                  />
                  <YAxis
                    width={locale === "ja" ? 64 : 36}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value: number) =>
                      locale === "ja"
                        ? compactRevenue.format(value)
                        : `$${value / 1000}k`
                    }
                  />
                  <ChartTooltip
                    content={<ChartTooltipContent hideIndicator />}
                  />
                  <Bar
                    dataKey="previous"
                    name={revenueChart.previous.label}
                    className="kujaku-fill-stripes-up"
                    {...kujakuChartBarProps}
                  />
                  <Bar
                    dataKey="current"
                    name={revenueChart.current.label}
                    className="kujaku-fill-solid"
                    {...kujakuChartBarProps}
                  />
                </BarChart>
              </ChartContainer>
            </KujakuFillPatternsProvider>
            <p className="mt-3 text-sm leading-prose text-muted-foreground">
              {messages.revenueChartDescription}
            </p>
            <details className="mt-2 text-sm">
              <summary className="w-fit cursor-pointer py-1">
                <Badge variant="link" className="underline">
                  {messages.revenueDataTable}
                </Badge>
              </summary>
              <Table aria-label={messages.revenueByDateAndPeriod}>
                <TableHeader>
                  <TableRow>
                    <TableHead scope="col">{messages.date}</TableHead>
                    <TableHead scope="col">{messages.previousPeriod}</TableHead>
                    <TableHead scope="col">{messages.currentPeriod}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {revenue.map(({ date, previous, current }) => (
                    <TableRow key={date}>
                      <TableHead scope="row">{date}</TableHead>
                      <TableCell>{revenueCurrency.format(previous)}</TableCell>
                      <TableCell>{revenueCurrency.format(current)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </details>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle role="heading" aria-level={2}>
              {messages.schedule}
            </CardTitle>
            <CardDescription>{messages.scheduleDescription}</CardDescription>
          </CardHeader>
          <CardContent>
            <Calendar
              className="w-full max-w-80 self-center p-0 [&_.rdp-day]:min-w-0 [&_.rdp-day_button]:min-w-0 [&_.rdp-month_grid]:table-fixed"
              {...(locale === "ja" ? japaneseCalendar : {})}
              mode="single"
              defaultMonth={sampleDate}
              selected={date}
              onSelect={setDate}
              fixedWeeks
            />
          </CardContent>
          <CardFooter>
            {date ? (
              <Badge variant="ghost" className="h-auto whitespace-normal">
                {date.toLocaleDateString(locale, {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
              </Badge>
            ) : (
              messages.selectADate
            )}
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle role="heading" aria-level={2}>
              {messages.teamMembers}
            </CardTitle>
            <CardDescription>{messages.teamMembersDescription}</CardDescription>
          </CardHeader>
          <CardContent>
            <ItemGroup>
              {members.map(
                ({ initials, name, role, color, status, badgeVariant }) => (
                  <Item key={initials} role="listitem" size="sm">
                    <ItemMedia>
                      <Avatar aria-hidden="true">
                        <AvatarFallback className={`${color} text-background`}>
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                    </ItemMedia>
                    <ItemContent className="min-w-28">
                      <ItemTitle className="line-clamp-none">
                        {messages[name]}
                      </ItemTitle>
                      <ItemDescription>{messages[role]}</ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <Badge variant={badgeVariant}>{messages[status]}</Badge>
                    </ItemActions>
                  </Item>
                )
              )}
            </ItemGroup>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle role="heading" aria-level={2}>
              {messages.notifications}
            </CardTitle>
            <CardDescription>
              {messages.notificationsDescription}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field orientation="horizontal">
                <FieldLabel htmlFor="dashboard-email">
                  {messages.emailUpdates}
                </FieldLabel>
                <Switch id="dashboard-email" defaultChecked />
              </Field>
              <Field orientation="horizontal">
                <FieldLabel htmlFor="dashboard-desktop">
                  {messages.desktopAlerts}
                </FieldLabel>
                <Switch id="dashboard-desktop" />
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>
        <Card className="min-[701px]:col-span-2">
          <CardHeader>
            <CardTitle role="heading" aria-level={2}>
              {messages.workspaceChat}
            </CardTitle>
            <CardDescription>
              {messages.workspaceChatDescription}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Chat />
          </CardContent>
        </Card>
      </div>
    </>
  )
}
