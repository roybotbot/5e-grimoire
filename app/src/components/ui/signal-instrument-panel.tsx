import * as React from "react"

import { cn } from "../../lib/utils"

function InstrumentPanel({
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="instrument-panel"
      className={cn(
        "cn-instrument-panel border bg-card text-card-foreground",
        className
      )}
      {...props}
    />
  )
}

function InstrumentPanelHeader({
  className,
  ...props
}: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="instrument-panel-header"
      className={cn(
        "cn-instrument-panel-header flex items-start justify-between border-b",
        className
      )}
      {...props}
    />
  )
}

function InstrumentPanelLabel({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="instrument-panel-label"
      className={cn("cn-instrument-panel-label", className)}
      {...props}
    />
  )
}

function InstrumentPanelTitle({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="instrument-panel-title"
      className={cn("cn-instrument-panel-title", className)}
      {...props}
    />
  )
}

function InstrumentPanelContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="instrument-panel-content"
      className={cn("cn-instrument-panel-content", className)}
      {...props}
    />
  )
}

function InstrumentPanelFooter({
  className,
  ...props
}: React.ComponentProps<"footer">) {
  return (
    <footer
      data-slot="instrument-panel-footer"
      className={cn("cn-instrument-panel-footer border-t", className)}
      {...props}
    />
  )
}

export {
  InstrumentPanel,
  InstrumentPanelHeader,
  InstrumentPanelLabel,
  InstrumentPanelTitle,
  InstrumentPanelContent,
  InstrumentPanelFooter,
}
