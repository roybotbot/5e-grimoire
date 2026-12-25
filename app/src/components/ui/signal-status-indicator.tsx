import * as React from "react"

import { cn } from "../../lib/utils"

const STATUS_MARKS = {
  online: (
    <svg width="9" height="9" viewBox="0 0 9 9">
      <circle cx="4.5" cy="4.5" r="4" fill="currentColor" />
    </svg>
  ),
  offline: (
    <svg width="9" height="9" viewBox="0 0 9 9">
      <circle cx="4.5" cy="4.5" r="4" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  ),
  busy: (
    <svg width="9" height="9" viewBox="0 0 9 9">
      <circle cx="4.5" cy="4.5" r="4" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M0.5 4.5 A4 4 0 0 0 8.5 4.5 Z" fill="currentColor" />
    </svg>
  ),
  error: (
    <svg width="9" height="9" viewBox="0 0 9 9">
      <line x1="1.5" y1="1.5" x2="7.5" y2="7.5" stroke="currentColor" strokeWidth="1.5" />
      <line x1="7.5" y1="1.5" x2="1.5" y2="7.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
} as const

const STATUS_LABELS = {
  online: "ONLINE",
  offline: "OFFLINE",
  busy: "BUSY",
  error: "ERROR",
} as const

type Status = keyof typeof STATUS_MARKS

function StatusIndicator({
  className,
  status,
  children,
  ...props
}: React.ComponentProps<"span"> & { status: Status }) {
  return (
    <span
      data-slot="status-indicator"
      data-status={status}
      className={cn("cn-status-indicator", className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "cn-status-indicator-mark",
          status === "online" && "bg-foreground text-background",
          status === "busy" && "bg-muted text-foreground",
          (status === "offline" || status === "error") &&
            "bg-background text-foreground"
        )}
      >
        {STATUS_MARKS[status]}
      </span>
      {children ?? STATUS_LABELS[status]}
    </span>
  )
}

export { StatusIndicator }
