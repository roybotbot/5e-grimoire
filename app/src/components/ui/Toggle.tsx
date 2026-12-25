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
      className={`h-7 px-2 border border-black rounded-[2px] font-mono text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black
        ${active ? "active bg-black text-white" : "bg-white text-black hover:bg-[#d4d4d4]"}`}
    >
      {label}
    </button>
  );
}
