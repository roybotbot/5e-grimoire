import type { ReactNode } from "react";
import { Link } from "react-router";
import { ThemeToggle } from "./ThemeToggle";

interface ListHeaderProps {
  title: string;
  count?: string;
  /** Controls shown beside the title, for example an All/Saved switch. */
  children?: ReactNode;
  /** Controls shown at the right edge, before the count. */
  actions?: ReactNode;
}

export function ListHeader({ title, count, children, actions }: ListHeaderProps) {
  return (
    <header className="flex h-12 flex-shrink-0 items-center justify-between border-b border-ink bg-paper px-4">
      <div className="flex items-center gap-3">
        <Link
          to="/"
          aria-label="Back to home"
          className="flex h-7 items-center border border-ink px-2 text-[13px] font-semibold uppercase tracking-[0.14em] hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          ← Home
        </Link>
        <h1 className="m-0 text-[23px] font-semibold uppercase tracking-[0.12em]">
          {title}
        </h1>
        {children}
      </div>
      <div className="flex items-center gap-3">
        {actions}
        <ThemeToggle />
        {count && (
          <span className="hidden text-[15.8px] sm:inline uppercase tracking-[0.12em] tabular-nums">
            {count}
          </span>
        )}
      </div>
    </header>
  );
}
