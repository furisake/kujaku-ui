import { useEffect, useState } from "react"
import { ExternalLink, Menu, XIcon } from "lucide-react"
import { layoutMessages, type Locale, type NavigationPage } from "@/i18n/ui"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

interface NavigationProps {
  links: readonly {
    id: NavigationPage | "GitHub"
    label: string
    href: string
    hrefLang?: Locale
  }[]
  currentPage?: NavigationPage
  locale: Locale
}

export function MainNavigation({
  links,
  currentPage,
  locale,
}: NavigationProps) {
  const messages = layoutMessages[locale]

  return (
    <NavigationMenu
      aria-label={messages.navigation}
      className="hidden max-w-full min-w-0 justify-self-center min-[701px]:flex"
    >
      <NavigationMenuList className="min-w-0 flex-wrap">
        {links.map(({ id, label, href, hrefLang }) => (
          <NavigationMenuItem key={href}>
            <NavigationMenuLink
              href={href}
              hrefLang={hrefLang}
              aria-label={
                id === "GitHub"
                  ? `${label} (${messages.externalLink})`
                  : undefined
              }
              active={currentPage === id}
            >
              {label}
              {id === "GitHub" && <ExternalLink aria-hidden="true" />}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}

export const mobileNavigationMedia = "(width < 701px)"

export function MobileNavigation({
  links,
  currentPage,
  locale,
}: NavigationProps) {
  const [open, setOpen] = useState(false)
  const messages = layoutMessages[locale]

  useEffect(() => {
    const mobile = window.matchMedia(mobileNavigationMedia)

    function closeOnDesktop(event: MediaQueryListEvent) {
      if (!event.matches) setOpen(false)
    }

    mobile.addEventListener("change", closeOnDesktop)
    return () => mobile.removeEventListener("change", closeOnDesktop)
  }, [])

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label={messages.openMenu}
        render={<Button variant="outline" size="icon-lg" />}
      >
        <Menu aria-hidden="true" />
      </SheetTrigger>
      <SheetContent side="right" showCloseButton={false}>
        <SheetHeader>
          <SheetTitle>{messages.menu}</SheetTitle>
        </SheetHeader>
        <SheetClose
          aria-label={messages.closeMenu}
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              className="absolute top-4 right-4"
            />
          }
        >
          <XIcon aria-hidden="true" />
        </SheetClose>
        <nav
          aria-label={messages.navigation}
          className="overflow-y-auto px-4 pb-4"
        >
          <ul className="grid gap-1">
            {links.map(({ id, label, href, hrefLang }) => {
              const active = currentPage === id

              return (
                <li key={href}>
                  <a
                    href={href}
                    hrefLang={hrefLang}
                    aria-label={
                      id === "GitHub"
                        ? `${label} (${messages.externalLink})`
                        : undefined
                    }
                    className={buttonVariants({
                      variant: active ? "secondary" : "ghost",
                      size: "lg",
                      className: "kujaku-nav-link w-full justify-start",
                    })}
                    aria-current={active ? "page" : undefined}
                  >
                    {label}
                    {id === "GitHub" && <ExternalLink aria-hidden="true" />}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
