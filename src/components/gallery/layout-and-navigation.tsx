import { galleryMessages, galleryStatusMessages } from "@/i18n/gallery-messages"
import {
  useDemoLocale,
  useDemoTranslations,
  useTranslatedPath,
} from "@/i18n/utils"
import { useState } from "react"
import { Home, LayoutPanelLeft, XIcon } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DirectionProvider } from "@/components/ui/direction"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { SheetClose } from "@/components/ui/sheet"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ExampleCard, ExamplePreview } from "./example-card"

export function LayoutAndNavigation() {
  const locale = useDemoLocale()
  const messages = useDemoTranslations(galleryMessages)
  const examplePath = useTranslatedPath(locale)("example")
  return (
    <>
      <ExampleCard id="accordion" name={messages.accordion}>
        <ExamplePreview>
          <Accordion>
            <AccordionItem value="delivery">
              <AccordionTrigger>{messages.nextReviewQuestion}</AccordionTrigger>
              <AccordionContent>{messages.reviewTimeReply}</AccordionContent>
            </AccordionItem>
            <AccordionItem value="location">
              <AccordionTrigger>
                {messages.reviewLocationQuestion}
              </AccordionTrigger>
              <AccordionContent>
                {messages.reviewLocationReply}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="aspect-ratio" name={messages.aspectRatio}>
        <ExamplePreview>
          <AspectRatio
            ratio={16 / 9}
            className="grid place-items-center rounded-md bg-muted text-sm text-muted-foreground"
          >
            16:9
          </AspectRatio>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="breadcrumb" name={messages.breadcrumb}>
        <ExamplePreview>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<a href={examplePath} />}>
                  {messages.example}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{messages.gallery}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="card" name={messages.card}>
        <ExamplePreview>
          <Card size="sm">
            <CardHeader>
              <CardTitle>{messages.designReview}</CardTitle>
              <CardDescription>{messages.reviewDateAndTime}</CardDescription>
            </CardHeader>
            <CardContent>{messages.workspaceMeetingRoom}</CardContent>
          </Card>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="carousel" name={messages.carousel}>
        <ExamplePreview>
          <Carousel className="mx-12" aria-roledescription={messages.carousel}>
            <CarouselContent>
              {[messages.discover, messages.design, messages.deliver].map(
                (step) => (
                  <CarouselItem
                    key={step}
                    aria-roledescription={galleryStatusMessages[locale].slide}
                  >
                    <div className="grid h-20 place-items-center rounded-lg bg-muted text-sm">
                      {step}
                    </div>
                  </CarouselItem>
                )
              )}
            </CarouselContent>
            <CarouselPrevious aria-label={messages.previousSlide} />
            <CarouselNext aria-label={messages.nextSlide} />
          </Carousel>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="collapsible" name={messages.collapsible}>
        <ExamplePreview>
          <Collapsible>
            <CollapsibleTrigger render={<Button variant="outline" />}>
              {messages.releaseNotes}
            </CollapsibleTrigger>
            <CollapsibleContent>
              {messages.releaseNotesContent}
            </CollapsibleContent>
          </Collapsible>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="command" name={messages.command}>
        <ExamplePreview>
          <CommandExample />
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="direction" name={messages.direction}>
        <ExamplePreview>
          <DirectionProvider direction="rtl">
            <p
              dir="rtl"
              lang="ar"
              className="rounded-md border p-3 text-sm leading-prose"
            >
              مرحبًا بكم في مساحة العمل
            </p>
          </DirectionProvider>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="navigation-menu" name={messages.navigationMenu}>
        <ExamplePreview>
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink href={examplePath}>
                  {messages.example}
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href="#tabs">
                  {messages.tabsExample}
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="pagination" name={messages.pagination}>
        <ExamplePreview>
          <PaginationExample />
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="resizable" name={messages.resizable}>
        <ExamplePreview>
          <ResizablePanelGroup className="min-h-24" orientation="horizontal">
            <ResizablePanel defaultSize="50%">
              <div className="grid h-full place-items-center p-2 text-sm">
                {messages.files}
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="50%">
              <div className="grid h-full place-items-center bg-muted p-2 text-sm">
                {messages.preview}
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="scroll-area" name={messages.scrollArea}>
        <ExamplePreview>
          <ScrollArea className="h-28">
            <ul className="divide-y px-3 text-sm">
              {[
                messages.roadmap,
                messages.prototypes,
                messages.designReview,
                messages.releaseNotes,
                messages.teamUpdates,
                messages.archive,
              ].map((item) => (
                <li key={item} className="py-2">
                  {item}
                </li>
              ))}
            </ul>
          </ScrollArea>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="separator" name={messages.separator}>
        <ExamplePreview>
          <div className="grid gap-2 text-sm">
            {messages.workspace}
            <Separator />
            <span className="text-muted-foreground">
              {messages.projectSettings}
            </span>
          </div>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="sidebar" name={messages.sidebar}>
        <ExamplePreview>
          <SidebarProvider className="min-h-0 overflow-hidden">
            <SidebarExample />
          </SidebarProvider>
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="tabs" name={messages.tabs}>
        <ExamplePreview>
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">{messages.overview}</TabsTrigger>
              <TabsTrigger value="activity">{messages.activity}</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              {messages.overviewTabContent}
            </TabsContent>
            <TabsContent value="activity">
              {messages.designReviewActivity}
            </TabsContent>
          </Tabs>
        </ExamplePreview>
      </ExampleCard>
    </>
  )
}

function CommandExample() {
  const locale = useDemoLocale()
  const messages = useDemoTranslations(galleryMessages)
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState("")

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <div className="grid justify-items-start gap-2">
        <DialogTrigger render={<Button variant="outline" />}>
          {messages.findPageLabel}
        </DialogTrigger>
        <p
          className="text-xs leading-prose text-muted-foreground empty:sr-only"
          role="status"
        >
          {selected && galleryStatusMessages[locale].pageSelected(selected)}
        </p>
      </div>
      <DialogContent closeLabel={messages.close}>
        <DialogHeader>
          <DialogTitle>{messages.findPageLabel}</DialogTitle>
        </DialogHeader>
        {/* cmdk scrolls its first selected item into view when mounted. */}
        <Command>
          <CommandInput
            aria-label={messages.findPageLabel}
            placeholder={messages.findPagePlaceholder}
          />
          <CommandList>
            <CommandEmpty>{messages.noMatchingPages}</CommandEmpty>
            {[messages.overview, messages.projects, messages.settings].map(
              (page) => (
                <CommandItem
                  key={page}
                  onSelect={() => {
                    setSelected(page)
                    setOpen(false)
                  }}
                >
                  {page}
                </CommandItem>
              )
            )}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  )
}

function PaginationExample() {
  const messages = useDemoTranslations(galleryMessages)
  const [current, setCurrent] = useState(1)
  return (
    <Pagination aria-label={messages.examplePages}>
      <PaginationContent>
        {[1, 2, 3].map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              href={`?page=${page}#pagination`}
              isActive={current === page}
              onClick={(event) => {
                event.preventDefault()
                setCurrent(page)
              }}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
      </PaginationContent>
    </Pagination>
  )
}

function SidebarExample() {
  const messages = useDemoTranslations(galleryMessages)
  const { isMobile, openMobile, setOpenMobile } = useSidebar()
  const links = [
    { href: "#gallery-top", label: messages.galleryTop, Icon: Home },
    {
      href: "#layout-and-navigation",
      label: messages.layoutAndNavigation,
      Icon: LayoutPanelLeft,
    },
  ]

  return (
    <>
      {isMobile && (
        <SidebarTrigger
          aria-label={messages.openSidebar}
          aria-expanded={openMobile}
          variant="outline"
          size="icon-lg"
        />
      )}
      <Sidebar collapsible={isMobile ? "offcanvas" : "none"} className="w-full">
        <SidebarContent>
          <SidebarGroup>
            <div className="flex items-center justify-between">
              <SidebarGroupLabel>{messages.workspace}</SidebarGroupLabel>
              {isMobile && (
                <SheetClose
                  aria-label={messages.close}
                  render={<Button variant="ghost" size="icon-lg" />}
                >
                  <XIcon aria-hidden="true" />
                </SheetClose>
              )}
            </div>
            <SidebarMenu>
              {links.map(({ href, label, Icon }) => (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton
                    className="h-auto min-h-8 whitespace-normal"
                    onClick={() => setOpenMobile(false)}
                    render={<a href={href} />}
                  >
                    <Icon aria-hidden="true" />
                    {label}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </>
  )
}
