import { useState } from "react";
import { Toggle } from "../ui/Toggle";
import { MultiDropdown } from "../ui/MultiDropdown";
import type { BestiaryFilterState } from "../../hooks/useBestiaryFilters";

const CR_RANGES = ["0", "⅛-½", "1-5", "6-10", "11-16", "17-20", "21+"];
const SIZES = ["Tiny", "Small", "Medium", "Large", "Huge", "Gargantuan"];

interface BestiaryFiltersProps {
  filters: BestiaryFilterState;
  toggleCrRange: (range: string) => void;
  toggleType: (type: string) => void;
  toggleSize: (size: string) => void;
  setSources: (sources: string[]) => void;
  setEnvironments: (environments: string[]) => void;
  hasActiveFilters: boolean;
  onClearAll: () => void;
  allTypes: string[];
  allSources: string[];
  allEnvironments: string[];
}

export function BestiaryFilters({
  filters,
  toggleCrRange,
  toggleType,
  toggleSize,
  setSources,
  setEnvironments,
  hasActiveFilters,
  onClearAll,
  allTypes,
  allSources,
  allEnvironments,
}: BestiaryFiltersProps) {
  const [expanded, setExpanded] = useState(false);

  const selectedSources = filters.sources ? Array.from(filters.sources) : [];
  const selectedEnvironments = filters.environments
    ? Array.from(filters.environments)
    : [];

  // For type dropdown, the store returns capitalized values but filters.types
  // stores lowercase base types. We need to map between them.
  // allTypes are capitalized; filters.types has lowercase.
  const selectedTypes = filters.types
    ? allTypes.filter((t) => filters.types!.has(t.toLowerCase()))
    : [];

  function handleTypeChange(selected: string[]) {
    // toggleType receives the lowercase base type
    // We compute the diff to find what was added/removed
    const currentLower = new Set(selectedTypes.map((t) => t.toLowerCase()));
    const nextLower = new Set(selected.map((t) => t.toLowerCase()));

    // Find added
    for (const t of nextLower) {
      if (!currentLower.has(t)) toggleType(t);
    }
    // Find removed
    for (const t of currentLower) {
      if (!nextLower.has(t)) toggleType(t);
    }
  }

  return (
    <div
      className="relative z-10 flex flex-shrink-0 flex-col gap-1.5 border-b border-ink bg-paper px-4 py-2"
    >
      {/* Row 1: CR ranges */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="min-w-[20px] text-[13px] font-semibold uppercase tracking-[0.14em]">
          CR
        </span>
        <div className="flex items-center gap-1 flex-wrap">
          {CR_RANGES.map((range) => (
            <Toggle
              key={range}
              label={range}
              active={filters.crRanges?.has(range) ?? false}
              onClick={() => toggleCrRange(range)}
            />
          ))}
        </div>
      </div>

      {/* Row 2: Size pills */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="min-w-[20px] text-[13px] font-semibold uppercase tracking-[0.14em]">
          Size
        </span>
        <div className="flex items-center gap-1 flex-wrap">
          {SIZES.map((size) => (
            <Toggle
              key={size}
              label={size}
              active={filters.sizes?.has(size) ?? false}
              onClick={() => toggleSize(size)}
            />
          ))}
        </div>
      </div>

      {/* Row 3: Type | Source | Environment | More | Clear */}
      <div className="flex items-center gap-2 flex-wrap">
        <MultiDropdown
          label="Type"
          options={allTypes}
          selected={selectedTypes}
          onChange={handleTypeChange}
        />
        <MultiDropdown
          label="Source"
          options={allSources}
          selected={selectedSources}
          onChange={setSources}
        />
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="h-7 max-sm:h-[23.8px] cursor-pointer border border-ink bg-paper px-2 max-sm:px-[6.8px] text-[13px] max-sm:text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-100 hover:bg-aluminum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {expanded ? "Less ▴" : "More ▾"}
        </button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearAll}
            className="ml-auto h-7 max-sm:h-[23.8px] cursor-pointer border border-ink bg-paper px-2 max-sm:px-[6.8px] text-[13px] max-sm:text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-100 hover:bg-aluminum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Expanded: Environment */}
      {expanded && (
        <div className="flex items-center gap-2 flex-wrap">
          <MultiDropdown
            label="Environment"
            options={allEnvironments}
            selected={selectedEnvironments}
            onChange={setEnvironments}
          />
        </div>
      )}
    </div>
  );
}
