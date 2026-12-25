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
        className={`h-7 px-2 border border-black rounded-[2px] font-mono text-[13px] font-semibold uppercase tracking-[0.14em] cursor-pointer flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
          selected.length > 0
            ? "bg-black text-white"
            : "bg-white text-black hover:bg-[#d4d4d4]"
        }`}
      >
        {label}
        {selected.length > 0 && (
          <span className="ml-1 border border-white px-1 tabular-nums">
            {selected.length}
          </span>
        )}
        <span aria-hidden="true" className="ml-1">
          {open ? "▴" : "▾"}
        </span>
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-1 z-50 bg-white border border-black shadow-[3px_3px_0_rgba(0,0,0,0.16)] max-h-[240px] overflow-y-auto min-w-[160px]">
          {options.map((option) => (
            <label
              key={option}
              className="flex items-center gap-2 px-3 py-1.5 text-[15.8px] cursor-pointer hover:bg-black hover:text-white"
            >
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={() => toggleOption(option)}
                className="accent-black"
              />
              {option}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
