import { galleryMessages } from "@/i18n/gallery-messages"
import { useDemoTranslations } from "@/i18n/utils"
import {
  ArrowDown,
  ArrowUpRight,
  Bell,
  Check,
  FileCode,
  FileText,
  Folder,
  Waypoints,
} from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Marker, MarkerContent } from "@/components/ui/marker"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"
import {
  kujakuChartLineProps,
  kujakuChartBarProps,
} from "@/lib/kujaku-ui/consts"
import { ExampleCard, ExamplePreview } from "./example-card"
import { KujakuFillPatternsProvider } from "../kujaku-ui/fill-patterns-provider"
import {
  ChartContainer,
  ChartLegend,
  ChartTooltip,
  ChartTooltipContent,
} from "../ui/chart"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts"

const monthlyProjects = [
  {
    month: "march",
    projects: 5,
    completed: 3,
    planned: 9,
    inReview: 1,
    className: "kujaku-fill-solid",
  },
  {
    month: "april",
    projects: 8,
    completed: 6,
    planned: 11,
    inReview: 2,
    className: "kujaku-fill-stripes-down",
  },
  {
    month: "may",
    projects: 12,
    completed: 5,
    planned: 14,
    inReview: 3,
    className: "kujaku-fill-dots-large",
  },
] as const

const projectLineSeries = [
  {
    dataKey: "projects",
    name: "started",
    props: kujakuChartLineProps.series1,
  },
  {
    dataKey: "completed",
    name: "completed",
    props: kujakuChartLineProps.series2,
  },
  {
    dataKey: "planned",
    name: "planned",
    props: kujakuChartLineProps.series3,
  },
  {
    dataKey: "inReview",
    name: "inReview",
    props: kujakuChartLineProps.series4,
  },
] as const

const patternClasses = [
  "kujaku-bg-solid",
  "kujaku-bg-stripes-horizontal",
  "kujaku-bg-stripes-vertical",
  "kujaku-bg-stripes-up",
  "kujaku-bg-stripes-down",
  "kujaku-bg-dots-small",
  "kujaku-bg-dots-large",
  "kujaku-bg-dots-staggered",
]

export function DisplayAndFeedback({
  code,
  highlightedCode,
}: {
  code: string
  highlightedCode: string
}) {
  const messages = useDemoTranslations(galleryMessages)
  const chartData = monthlyProjects.map((row) => ({
    ...row,
    month: messages[row.month],
  }))
  const projectsByMonth = chartData
    .map(({ month, projects }) => `${month} ${projects}`)
    .join(", ")

  return (
    <>
      <ExampleCard id="alert" name={messages.alert}>
        <ExamplePreview>
          <Alert>
            <Bell />
            <AlertTitle>{messages.updatesAreOn}</AlertTitle>
            <AlertDescription>
              {messages.updatesEnabledDescription}
            </AlertDescription>
          </Alert>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="attachment" name={messages.attachment}>
        <ExamplePreview>
          <Attachment>
            <AttachmentMedia>
              <FileText />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{messages.reviewAttachmentName}</AttachmentTitle>
              <AttachmentDescription>240 KB</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="avatar" name={messages.avatar}>
        <ExamplePreview>
          <AvatarGroup>
            {["AB", "RS", "HK"].map((initials) => (
              <Avatar key={initials}>
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="chart" name={messages.fill} wide>
        <ExamplePreview className="min-[701px]:col-span-2">
          <KujakuFillPatternsProvider>
            <div className="grid gap-4 min-[701px]:grid-cols-2">
              <div className="min-w-0">
                <h4 className="mb-2">{messages.chart}</h4>
                <figure className="min-w-0 space-y-5">
                  <ChartContainer config={{}} className="h-36 w-full">
                    <BarChart accessibilityLayer data={chartData}>
                      <CartesianGrid vertical={false} />
                      <XAxis dataKey="month" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar
                        dataKey="projects"
                        name={messages.projects}
                        {...kujakuChartBarProps}
                      />
                    </BarChart>
                  </ChartContainer>
                  {/* Keep every value available as text outside the chart and tooltip. */}
                  <figcaption className="mt-2 text-sm text-muted-foreground">
                    {messages.projectsByMonth} {projectsByMonth}.
                  </figcaption>
                </figure>
                <div className="mt-4">
                  <h4 className="mb-2">{messages.background}</h4>
                  <div
                    className="flex min-h-16 overflow-hidden rounded-md border bg-secondary text-secondary-foreground"
                    style={{
                      maskImage:
                        "radial-gradient(circle at left, transparent 6px, black 6.5px), radial-gradient(circle at right, transparent 6px, black 6.5px)",
                      maskComposite: "intersect",
                    }}
                  >
                    <span className="flex flex-1 items-center px-4 font-medium">
                      {messages.workshopPass}
                    </span>
                    <div
                      aria-hidden="true"
                      className="kujaku-bg-stripes-up w-1/3 shrink-0 border-s border-dashed border-(--kujaku-bg-ink)"
                    />
                  </div>
                </div>
              </div>
              <div className="min-w-0">
                <h4 className="mb-2">{messages.patterns}</h4>
                <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-3">
                  {patternClasses.map((className) => (
                    <li key={className} className="min-w-0 space-y-1">
                      <div
                        aria-hidden="true"
                        className={`h-12 w-full rounded-sm ${className}`}
                      />
                      <span className="block text-sm wrap-anywhere text-muted-foreground">
                        {className}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </KujakuFillPatternsProvider>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="line-chart" name={messages.lineChart}>
        <ExamplePreview>
          <figure className="min-w-0 space-y-5">
            <ChartContainer config={{}} className="h-52 w-full">
              <LineChart
                accessibilityLayer
                aria-label={messages.projectStatusByMonth}
                data={chartData}
              >
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} width={28} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend iconType="plainline" itemSorter={null} />
                {projectLineSeries.map(({ dataKey, name, props: style }) => (
                  <Line
                    key={dataKey}
                    dataKey={dataKey}
                    name={messages[name]}
                    {...style}
                  />
                ))}
              </LineChart>
            </ChartContainer>
            <figcaption className="mt-2 text-sm text-muted-foreground">
              <ul className="grid gap-1">
                {projectLineSeries.map(({ dataKey, name }) => (
                  <li key={dataKey}>
                    {messages[name]}:{" "}
                    {chartData
                      .map((row) => `${row.month} ${row[dataKey]}`)
                      .join(", ")}
                    .
                  </li>
                ))}
              </ul>
            </figcaption>
          </figure>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard
        id="code-block"
        name={messages.codeBlock}
        className="rounded-(--code-radius)"
      >
        <ExamplePreview>
          <CodeBlock size="sm">
            <CodeBlockHeader>
              <CodeBlockTitle id="hello-file" className="font-mono">
                <FileCode aria-hidden="true" />
                hello.js
              </CodeBlockTitle>
              <CodeBlockActions>
                <CodeBlockCopyButton
                  value={code}
                  copyLabel={messages.copy}
                  copiedLabel={messages.copied}
                  aria-describedby="hello-file"
                />
              </CodeBlockActions>
            </CodeBlockHeader>
            <CodeBlockContent lineNumbers aria-labelledby="hello-file">
              <CodeBlockLine>
                <span dangerouslySetInnerHTML={{ __html: highlightedCode }} />
              </CodeBlockLine>
            </CodeBlockContent>
          </CodeBlock>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="message" name={messages.message} wide>
        <ExamplePreview id="bubble" name={messages.bubble}>
          <BubbleGroup className="rounded-lg bg-muted p-3">
            <Bubble align="end">
              <BubbleContent>{messages.askPrototypeReady}</BubbleContent>
            </Bubble>
            <Bubble variant="outline">
              <BubbleContent>{messages.confirmPrototypeReady}</BubbleContent>
            </Bubble>
          </BubbleGroup>
        </ExamplePreview>

        <ExamplePreview name={messages.message}>
          <Message className="rounded-lg bg-muted p-3">
            <MessageAvatar>
              <Avatar aria-hidden="true">
                <AvatarFallback>
                  <Waypoints className="size-4" />
                </AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <MessageHeader className="flex-wrap gap-x-2 gap-y-1">
                Kujaku
                <time dateTime="10:04">{messages.sampleMessageTime}</time>
              </MessageHeader>
              <Bubble variant="outline" className="max-w-full">
                <BubbleContent>{messages.prototypeReadyMessage}</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </ExamplePreview>

        <ExamplePreview
          id="message-scroller"
          name={messages.messageScroller}
          description={messages.messageScrollerDescription}
          className="min-[701px]:col-span-2"
        >
          <MessageScrollerProvider defaultScrollPosition="start">
            <MessageScroller className="h-40 rounded-lg bg-muted">
              {/* The fade can hide the preview in WebKit. */}
              <MessageScrollerViewport
                className="mask-none focus-visible:-outline-offset-2"
                tabIndex={0}
                aria-label={messages.exampleConversation}
              >
                <MessageScrollerContent className="gap-3 p-3">
                  {[
                    { text: messages.askPrototypeReady, outgoing: true },
                    {
                      text: messages.prototypeSharedReply,
                      outgoing: false,
                    },
                    { text: messages.askReviewTime, outgoing: true },
                    { text: messages.reviewTimeReply, outgoing: false },
                    { text: messages.reviewGoodbye, outgoing: false },
                  ].map(({ text, outgoing }) => (
                    <MessageScrollerItem
                      key={text}
                      className="[content-visibility:visible]"
                    >
                      <BubbleGroup>
                        <Bubble
                          align={outgoing ? "end" : "start"}
                          variant={outgoing ? "default" : "outline"}
                        >
                          <BubbleContent>{text}</BubbleContent>
                        </Bubble>
                      </BubbleGroup>
                    </MessageScrollerItem>
                  ))}
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton
                size="sm"
                aria-label={messages.jumpToLatestReply}
              >
                <ArrowDown /> {messages.latest}
              </MessageScrollerButton>
            </MessageScroller>
          </MessageScrollerProvider>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="badge" name={messages.badge}>
        <ExamplePreview>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>
              <Check />
              {messages.active}
            </Badge>
            <Badge variant="secondary">{messages.draft}</Badge>
            <Badge variant="outline">{messages.inReview}</Badge>
            <Badge variant="destructive">{messages.archived}</Badge>
          </div>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="empty" name={messages.empty}>
        <ExamplePreview>
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Folder />
              </EmptyMedia>
              <EmptyTitle>{messages.noProjects}</EmptyTitle>
              <EmptyDescription>
                {messages.emptyProjectsDescription}
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="item" name={messages.item}>
        <ExamplePreview>
          <Item variant="outline">
            <ItemMedia variant="icon">
              <Folder />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{messages.websiteRefresh}</ItemTitle>
              <ItemDescription>{messages.designWorkspace}</ItemDescription>
            </ItemContent>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
          </Item>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="kbd" name={messages.keyboardShortcut}>
        <ExamplePreview>
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="marker" name={messages.marker}>
        <ExamplePreview>
          <Marker variant="separator">
            <MarkerContent>{messages.sampleMarkerDate}</MarkerContent>
          </Marker>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="progress" name={messages.progress}>
        <ExamplePreview>
          <Progress value={65}>
            <ProgressLabel>{messages.projectCompletion}</ProgressLabel>
            <ProgressValue />
          </Progress>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="loading" name={messages.loading}>
        <ExamplePreview id="skeleton" name={messages.skeleton}>
          <div
            className="flex items-center gap-3"
            role="status"
            aria-label={messages.loadingProfile}
          >
            <Skeleton className="size-9 rounded-full" />
            <div className="grid flex-1 gap-2">
              <Skeleton className="h-3 w-2/3" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
        </ExamplePreview>
        <ExamplePreview id="spinner" name={messages.spinner}>
          <div className="flex items-center gap-2 text-sm">
            <Spinner aria-label={messages.loading} />
            {messages.loadingProjects}
          </div>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="table" name={messages.table}>
        <ExamplePreview>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{messages.project}</TableHead>
                <TableHead>{messages.status}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>{messages.workspaceRefresh}</TableCell>
                <TableCell>
                  <Badge>{messages.active}</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>{messages.onboarding}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{messages.draft}</Badge>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="trace" name={messages.trace}>
        <ExamplePreview>
          <Trace>
            <TraceCollapsible>
              <TraceCollapsibleTrigger>
                <TraceLine>
                  <TraceIcon>
                    <Check />
                  </TraceIcon>
                  <TraceTitle>{messages.notesLoadedTitle}</TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent>
                {messages.notesLoadedDescription}
              </TraceCollapsibleContent>
            </TraceCollapsible>
          </Trace>
        </ExamplePreview>
      </ExampleCard>
    </>
  )
}
