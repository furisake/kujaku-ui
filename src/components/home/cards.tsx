import { type ReactNode, useId, useState } from "react"
import { FolderOpenIcon, InfoIcon } from "lucide-react"
import { homeMessages, type Locale } from "@/i18n/ui"
import { KujakuFillPatternsProvider } from "@/components/kujaku-ui/fill-patterns-provider"
import { Alert, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Slider } from "@/components/ui/slider"
import { toast, Toaster } from "@/components/ui/toast"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function UniversalDesignCard({ locale }: { locale: Locale }) {
  const messages = homeMessages[locale]
  const visualNeeds = (
    <a
      href="https://www.w3.org/WAI/people-use-web/abilities-barriers/visual/"
      hrefLang="en"
    >
      {messages.visualNeedsLink}
    </a>
  )
  return (
    <PrincipleCard
      title={messages.universalDesignTitle}
      description={
        <>
          {messages.visualNeedsIntro}
          {visualNeeds}
          {messages.visualNeedsEnd}
          <VisualNeedsTooltip locale={locale} />
        </>
      }
    >
      <PatternBarPreview locale={locale} />
    </PrincipleCard>
  )
}

export function StyleAndAccessibilityCard({ locale }: { locale: Locale }) {
  const messages = homeMessages[locale]
  return (
    <PrincipleCard
      title={messages.styleAndAccessibilityTitle}
      description={messages.styleAndAccessibilityDescription}
    >
      <EmptyProjectsPreview locale={locale} />
    </PrincipleCard>
  )
}

export function BreakTheBarriersCard({
  locale,
  guideUrl,
}: {
  locale: Locale
  guideUrl: string
}) {
  const messages = homeMessages[locale]
  return (
    <PrincipleCard
      title={messages.breakTheBarriersTitle}
      description={messages.breakTheBarriersDescription}
    >
      <BarrierComparisonPreview locale={locale} guideUrl={guideUrl} />
    </PrincipleCard>
  )
}

function PrincipleCard({
  title,
  description,
  children,
}: {
  title: string
  description: ReactNode
  children: ReactNode
}) {
  return (
    <Card className="min-[920px]:row-span-2 min-[920px]:grid min-[920px]:grid-rows-subgrid">
      <CardHeader>
        <h2 className="mb-0">{title}</h2>
        <CardDescription className="mt-2">
          <p data-prose>{description}</p>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex min-h-52 flex-1 flex-col rounded-lg border border-border/30 bg-muted/50 p-3">
          {children}
        </div>
      </CardContent>
    </Card>
  )
}

function VisualNeedsTooltip({ locale }: { locale: Locale }) {
  const messages = homeMessages[locale]
  const [open, setOpen] = useState(false)

  return (
    <TooltipProvider>
      <Tooltip open={open} onOpenChange={setOpen}>
        <TooltipTrigger
          closeOnClick={false}
          onClick={() => setOpen(true)}
          render={
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="ms-0.5 size-6 align-[-0.25em]"
              aria-label={messages.visualNeedsTooltipLabel}
            />
          }
        >
          <InfoIcon aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent>{messages.visualNeedsTooltip}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

const barPatterns = [
  { pattern: "solid", share: 43, fill: "kujaku-fill-solid" },
  { pattern: "dots", share: 33, fill: "kujaku-fill-dots-small" },
  { pattern: "stripes", share: 24, fill: "kujaku-fill-stripes-up" },
] as const

function PatternBarPreview({ locale }: { locale: Locale }) {
  const messages = homeMessages[locale]
  const scaleMax = 50

  return (
    <figure>
      <figcaption className="font-bold">{messages.chartCaption}</figcaption>
      <KujakuFillPatternsProvider>
        <ul
          aria-label={messages.chartPatternsLabel}
          className="mt-3 grid gap-2 border-s pb-2 text-xs"
        >
          {barPatterns.map(({ pattern, share, fill }) => (
            <li key={fill}>
              <div className="flex justify-between gap-2 ps-2">
                <span>{messages.patterns[pattern]}</span>
                <span className="font-bold tabular-nums">{share}%</span>
              </div>
              <svg aria-hidden="true" className="mt-1 block h-4.5 w-full">
                <rect
                  x="0.5"
                  y="0.5"
                  className={fill}
                  style={{
                    width: `calc(${(share / scaleMax) * 100}% - 1px)`,
                    height: "calc(100% - 1px)",
                  }}
                />
              </svg>
            </li>
          ))}
        </ul>
        <div
          aria-hidden="true"
          className="grid grid-cols-3 border-t text-xs text-muted-foreground tabular-nums"
        >
          <span className="flex flex-col items-start gap-0.5">
            <span className="h-1 border-s" />
            0%
          </span>
          <span className="flex flex-col items-center gap-0.5">
            <span className="h-1 border-s" />
            {scaleMax / 2}%
          </span>
          <span className="flex flex-col items-end gap-0.5">
            <span className="h-1 border-s" />
            {scaleMax}%
          </span>
        </div>
      </KujakuFillPatternsProvider>
    </figure>
  )
}

function EmptyProjectsPreview({ locale }: { locale: Locale }) {
  const messages = homeMessages[locale]
  return (
    <Empty className="p-4">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderOpenIcon aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>{messages.emptyProjectsTitle}</EmptyTitle>
        <EmptyDescription>{messages.emptyProjectsDescription}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}

function BarrierComparisonPreview({
  locale,
  guideUrl,
}: {
  locale: Locale
  guideUrl: string
}) {
  const messages = homeMessages[locale]
  const accessLabelId = useId()
  const [access, setAccess] = useState(30)
  const barriers = 100 - access

  return (
    <figure className="flex flex-col gap-3">
      <figcaption className="font-bold">
        {messages.barrierComparisonTitle}
      </figcaption>
      <dl className="grid grid-cols-2 gap-4 text-xs">
        <div className="space-y-1 text-primary">
          <dt id={accessLabelId}>{messages.access}</dt>
          <dd className="text-xl leading-tight font-bold tabular-nums">
            {access}%
          </dd>
        </div>
        <div className="space-y-1 text-end text-destructive">
          <dt>{messages.barriers}</dt>
          <dd className="text-xl leading-tight font-bold tabular-nums">
            {barriers}%
          </dd>
        </div>
      </dl>
      <Slider
        className="py-2 **:data-[slot=slider-track]:bg-destructive"
        aria-labelledby={accessLabelId}
        value={[access]}
        onValueChange={(value) => {
          const nextAccess = typeof value === "number" ? value : value[0]
          setAccess(nextAccess)

          if (nextAccess === 100 && access < 100) {
            toast.add({
              title: messages.barriersCleared,
              type: "success",
              actionProps: {
                children: messages.getStarted,
                onClick: () => window.location.assign(guideUrl),
              },
            })
          }
        }}
      />
      <Alert role="note">
        <InfoIcon aria-hidden="true" />
        <AlertTitle>{messages.sliderInstruction}</AlertTitle>
      </Alert>
      <Toaster
        closeLabel={messages.closeToast}
        viewportLabel={messages.toastViewport}
      />
    </figure>
  )
}
