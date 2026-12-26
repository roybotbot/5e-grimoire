import { Toggle } from "../ui/Toggle";
import { MultiDropdown } from "../ui/MultiDropdown";
import type { SpeciesFilterState } from "../../hooks/useSpeciesFilters";

const SIZES = ["Small", "Medium", "Large"];

interface SpeciesFiltersProps {
  filters: SpeciesFilterState;
  toggleSize: (size: string) => void;
  toggleDarkvision: () => void;
  setSources: (sources: string[]) => void;
  allSources: string[];
  hasActiveFilters: boolean;
  onClearAll: () => void;
}

export function SpeciesFilters({
  filters,
  toggleSize,
  toggleDarkvision,
  setSources,
  allSources,
  hasActiveFilters,
  onClearAll,
}: SpeciesFiltersProps) {
  const selectedSources = filters.sources ? Array.from(filters.sources) : [];

  return (
    <div
      className="relative z-10 flex flex-shrink-0 flex-col gap-1.5 border-b border-ink bg-paper px-4 py-2"
    >
      {/* Row: Size pills | Darkvision toggle | Source dropdown | Clear All */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="min-w-8 text-[13px] font-semibold uppercase tracking-[0.14em]">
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

        <div className="w-px self-stretch bg-ink" aria-hidden="true" />

        <Toggle
          label="Darkvision"
          active={filters.hasDarkvision === true}
          onClick={toggleDarkvision}
        />

        <MultiDropdown
          label="Source"
          options={allSources}
          selected={selectedSources}
          onChange={setSources}
        />

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearAll}
            className="ml-auto min-h-7 max-sm:min-h-[23.8px] max-sm:h-[23.8px] cursor-pointer border border-ink bg-paper px-2 max-sm:px-[6.8px] text-[13px] max-sm:text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-100 ease-linear hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Clear All
          </button>
        )}
      </div>
    </div>
  );
}
