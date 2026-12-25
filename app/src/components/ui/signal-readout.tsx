import * as React from "react"

import { cn } from "../../lib/utils"

function Readout({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="readout"
      className={cn(
        "cn-readout border bg-card text-card-foreground",
        className
      )}
      {...props}
    />
  )
}

function ReadoutHeader({
  className,
  ...props
}: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="readout-header"
      className={cn(
        "cn-readout-header flex items-center justify-between border-b",
        className
      )}
      {...props}
    />
  )
}

function ReadoutBody({ className, ...props }: React.ComponentProps<"dl">) {
  return (
    <dl
      data-slot="readout-body"
      className={cn("cn-readout-body", className)}
      {...props}
    />
  )
}

function ReadoutRow({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="readout-row"
      className={cn(
        "cn-readout-row grid grid-cols-[minmax(0,1fr)_auto] items-baseline",
        className
      )}
      {...props}
    />
  )
}

function ReadoutKey({ className, ...props }: React.ComponentProps<"dt">) {
  return (
    <dt
      data-slot="readout-key"
      className={cn("cn-readout-key", className)}
      {...props}
    />
  )
}

function ReadoutValue({ className, ...props }: React.ComponentProps<"dd">) {
  return (
    <dd
      data-slot="readout-value"
      className={cn("cn-readout-value tabular-nums", className)}
      {...props}
    />
  )
}

export {
  Readout,
  ReadoutHeader,
  ReadoutBody,
  ReadoutRow,
  ReadoutKey,
  ReadoutValue,
}
