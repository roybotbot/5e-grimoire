import { useRef, useState, useEffect } from "react";

interface MultiDropdownProps {
  label: string;
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
}

export function MultiDropdown({
  label,
  options,
  selected,
  onChange,
}: MultiDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleMouseDown(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function toggleOption(option: string) {
    if (selected.includes(option)) {
      onChange(selected.filter((s) => s !== option));
    } else {
      onChange([...selected, option]);
    }
  }

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`h-7 max-sm:h-[23.8px] px-2 max-sm:px-[6.8px] border border-ink rounded-[2px] font-mono text-[13px] max-sm:text-[11px] font-semibold uppercase tracking-[0.14em] cursor-pointer flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
          selected.length > 0
            ? "bg-ink text-paper"
            : "bg-paper text-ink hover:bg-aluminum"
        }`}
      >
        {label}
        {selected.length > 0 && (
          <span className="ml-1 border border-paper px-1 tabular-nums">
            {selected.length}
          </span>
        )}
        <span aria-hidden="true" className="ml-1">
          {open ? "▴" : "▾"}
        </span>
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-1 z-50 bg-paper border border-ink shadow-[3px_3px_0_var(--shadow-color)] max-h-[240px] overflow-y-auto min-w-[160px]">
          {options.map((option) => (
            <label
              key={option}
              className="flex items-center gap-2 px-3 py-1.5 text-[15.8px] cursor-pointer hover:bg-ink hover:text-paper"
            >
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={() => toggleOption(option)}
                className="accent-ink"
              />
              {option}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
