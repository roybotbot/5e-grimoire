import * as React from "react"

import { cn } from "../../lib/utils"

function SpecGrid({ className, ...props }: React.ComponentProps<"dl">) {
  return (
    <dl
      data-slot="spec-grid"
      className={cn("cn-spec-grid grid gap-px bg-foreground", className)}
      {...props}
    />
  )
}

function SpecCell({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="spec-cell"
      className={cn("cn-spec-cell bg-background", className)}
      {...props}
    />
  )
}

function SpecLabel({ className, ...props }: React.ComponentProps<"dt">) {
  return (
    <dt
      data-slot="spec-label"
      className={cn("cn-spec-label", className)}
      {...props}
    />
  )
}

function SpecValue({ className, ...props }: React.ComponentProps<"dd">) {
  return (
    <dd
      data-slot="spec-value"
      className={cn("cn-spec-value tabular-nums", className)}
      {...props}
    />
  )
}

export { SpecGrid, SpecCell, SpecLabel, SpecValue }
