import type { ComponentProps } from "react"
import { Button } from "@/components/ui/button"

type LinkButtonProps = Omit<
  ComponentProps<typeof Button>,
  "nativeButton" | "render"
> &
  Pick<ComponentProps<"a">, "hrefLang"> & {
    href: string
  }

export function LinkButton({ href, hrefLang, ...props }: LinkButtonProps) {
  return (
    <Button
      {...props}
      nativeButton={false}
      render={<a href={href} hrefLang={hrefLang} role="link" />}
    />
  )
}
