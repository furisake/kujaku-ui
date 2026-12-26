import { galleryMessages } from "@/i18n/gallery-messages"
import { useDemoTranslations } from "@/i18n/utils"
import { useState } from "react"
import { Info } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import {
  Menubar,
  MenubarContent,
  MenubarMenu,
  MenubarTrigger,
  MenubarCheckboxItem,
} from "@/components/ui/menubar"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Toaster, toast } from "@/components/ui/toast"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import { ExampleCard, ExamplePreview } from "./example-card"

export function MenusAndOverlays() {
  const messages = useDemoTranslations(galleryMessages)
  return (
    <>
      <ExampleCard id="overlay" name={messages.overlay} wide>
        <ExamplePreview id="alert-dialog" name={messages.alertDialog}>
          <AlertDialogExample />
        </ExamplePreview>
        <ExamplePreview id="dialog" name={messages.dialog}>
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>
              {messages.projectDetails}
            </DialogTrigger>
            <DialogContent closeLabel={messages.close}>
              <DialogHeader>
                <DialogTitle>{messages.designReview}</DialogTitle>
                <DialogDescription>
                  {messages.reviewTimeReply}
                </DialogDescription>
              </DialogHeader>
              <DialogFooter showCloseButton />
            </DialogContent>
          </Dialog>
        </ExamplePreview>
        <ExamplePreview id="drawer" name={messages.drawer}>
          <Drawer showSwipeHandle>
            <DrawerTrigger render={<Button variant="outline" />}>
              {messages.openDrawer}
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>{messages.recentActivity}</DrawerTitle>
                <DrawerDescription>
                  {messages.designReviewActivity}
                </DrawerDescription>
              </DrawerHeader>
              <DrawerFooter>
                <DrawerClose render={<Button variant="outline" />}>
                  {messages.close}
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </ExamplePreview>
        <ExamplePreview id="hover-card" name={messages.hoverCard}>
          <HoverCardExample />
        </ExamplePreview>
        <ExamplePreview id="popover" name={messages.popover}>
          <Popover>
            <PopoverTrigger render={<Button variant="outline" />}>
              {messages.workspaceInfo}
            </PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>{messages.kujakuWorkspace}</PopoverTitle>
                <PopoverDescription>
                  {messages.workspaceInfoDescription}
                </PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </ExamplePreview>
        <ExamplePreview id="sheet" name={messages.sheet}>
          <Sheet>
            <SheetTrigger render={<Button variant="outline" />}>
              {messages.projectSettings}
            </SheetTrigger>
            <SheetContent closeLabel={messages.close}>
              <SheetHeader>
                <SheetTitle>{messages.projectSettings}</SheetTitle>
                <SheetDescription>
                  {messages.projectSettingsDescription}
                </SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
        </ExamplePreview>
        <ExamplePreview id="toast" name={messages.toast}>
          <Toaster
            closeLabel={messages.closeToast}
            viewportLabel={messages.notifications}
          >
            <Button
              variant="outline"
              onClick={() =>
                toast.add({
                  title: messages.changesSaved,
                  description: messages.settingsSavedDescription,
                  type: "success",
                })
              }
            >
              {messages.showNotification}
            </Button>
          </Toaster>
        </ExamplePreview>
        <ExamplePreview id="tooltip" name={messages.tooltip}>
          <TooltipExample />
        </ExamplePreview>
      </ExampleCard>

      <ExampleCard id="menu" name={messages.menu} wide>
        <ExamplePreview id="context-menu" name={messages.contextMenu}>
          <ContextMenuExample />
        </ExamplePreview>
        <ExamplePreview id="dropdown-menu" name={messages.dropdownMenu}>
          <DropdownExample />
        </ExamplePreview>
        <ExamplePreview id="menubar" name={messages.menubar}>
          <MenubarExample />
        </ExamplePreview>
      </ExampleCard>
    </>
  )
}

function HoverCardExample() {
  const messages = useDemoTranslations(galleryMessages)
  const [open, setOpen] = useState(false)

  return (
    <HoverCard open={open} onOpenChange={setOpen}>
      <HoverCardTrigger
        render={<Button variant="link" />}
        aria-expanded={open}
        aria-describedby={open ? "gallery-member-bio" : undefined}
        onClick={() => setOpen(true)}
      >
        {messages.alexanderGrahamBell}
      </HoverCardTrigger>
      <HoverCardContent id="gallery-member-bio">
        {messages.memberBio}
      </HoverCardContent>
    </HoverCard>
  )
}

function TooltipExample() {
  const messages = useDemoTranslations(galleryMessages)
  const [open, setOpen] = useState(false)

  return (
    <TooltipProvider>
      <Tooltip open={open} onOpenChange={setOpen}>
        <TooltipTrigger
          closeOnClick={false}
          onClick={() => setOpen(true)}
          render={
            <Button
              variant="outline"
              size="icon-lg"
              aria-label={messages.workspaceHelp}
            />
          }
        >
          <Info aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent>{messages.workspaceHelp}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

function ContextMenuExample() {
  const messages = useDemoTranslations(galleryMessages)
  const [status, setStatus] = useState<
    "contextMenuInstruction" | "pinnedConfirmation" | "movedToArchive"
  >("contextMenuInstruction")
  return (
    <ContextMenu>
      <ContextMenuTrigger
        className="grid min-h-20 place-items-center rounded-lg border border-dashed p-3 text-center text-sm text-muted-foreground"
        tabIndex={0}
      >
        <span role="status">{messages[status]}</span>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onClick={() => setStatus("pinnedConfirmation")}>
          {messages.pin}
        </ContextMenuItem>
        <ContextMenuItem onClick={() => setStatus("movedToArchive")}>
          {messages.archive}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

function DropdownExample() {
  const messages = useDemoTranslations(galleryMessages)
  const [bookmarked, setBookmarked] = useState(true)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        {messages.viewOptions}
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuCheckboxItem
          checked={bookmarked}
          onCheckedChange={setBookmarked}
        >
          {messages.showBookmarks}
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function AlertDialogExample() {
  const messages = useDemoTranslations(galleryMessages)
  const [archived, setArchived] = useState(false)
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <AlertDialog>
        <AlertDialogTrigger
          render={<Button variant="outline" disabled={archived} />}
        >
          {messages.archiveProject}
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {messages.archiveConfirmationTitle}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {messages.archiveConfirmationDescription}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{messages.cancel}</AlertDialogCancel>
            <AlertDialogAction onClick={() => setArchived(true)}>
              {messages.archive}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      {archived && <span role="status">{messages.archiveSuccess}</span>}
    </div>
  )
}

function MenubarExample() {
  const messages = useDemoTranslations(galleryMessages)
  const [compact, setCompact] = useState(false)
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>{messages.view}</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={compact} onCheckedChange={setCompact}>
            {messages.compactView}
          </MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
