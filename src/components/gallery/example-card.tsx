import type { ReactNode } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function ExampleCard({
  id,
  name,
  wide,
  className,
  children,
}: {
  id: string
  name: string
  wide?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <Card
      id={id}
      size="sm"
      className={cn(
        "min-w-0 scroll-mt-4",
        className,
        wide && "min-[701px]:col-span-2"
      )}
    >
      <CardHeader>
        <CardTitle role="heading" aria-level={3}>
          {name}
        </CardTitle>
      </CardHeader>
      <CardContent
        className={cn("grid gap-4", wide && "min-[701px]:grid-cols-2")}
      >
        {children}
      </CardContent>
    </Card>
  )
}

export function ExamplePreview({
  id,
  name,
  description,
  className,
  children,
}: {
  id?: string
  name?: string
  description?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div id={id} className={cn("min-w-0 scroll-mt-4", className)}>
      {name && <h4 className="mb-2">{name}</h4>}
      {description && (
        <p className="mb-3 text-xs leading-prose text-muted-foreground">
          {description}
        </p>
      )}
      {children}
    </div>
  )
}
