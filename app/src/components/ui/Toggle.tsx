interface ToggleProps {
  label: string;
  active: boolean;
  onClick: () => void;
  title?: string;
}

export function Toggle({ label, active, onClick, title }: ToggleProps) {
  return (
    <button
      type="button"
      title={title}
      aria-pressed={active}
      onClick={onClick}
      className={`h-7 max-sm:h-[23.8px] px-2 max-sm:px-[6.8px] border border-ink rounded-[2px] font-mono text-[13px] max-sm:text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink
        ${active ? "active bg-ink text-paper" : "bg-paper text-ink hover:bg-aluminum"}`}
    >
      {label}
    </button>
  );
}
