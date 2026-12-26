import { Toggle } from "../ui/Toggle";
import { MultiDropdown } from "../ui/MultiDropdown";
import type { FeatFilterState } from "../../hooks/useFeatFilters";

interface FeatFiltersProps {
  filters: FeatFilterState;
  setCategories: (categories: string[]) => void;
  setSources: (sources: string[]) => void;
  toggleHasPrerequisite: () => void;
  allCategories: string[];
  allSources: string[];
  hasActiveFilters: boolean;
  onClearAll: () => void;
}

export function FeatFilters({
  filters,
  setCategories,
  setSources,
  toggleHasPrerequisite,
  allCategories,
  allSources,
  hasActiveFilters,
  onClearAll,
}: FeatFiltersProps) {
  const selectedCategories = filters.categories ? Array.from(filters.categories) : [];
  const selectedSources = filters.sources ? Array.from(filters.sources) : [];

  return (
    <div
      className="relative z-10 flex flex-shrink-0 flex-col gap-1.5 border-b border-ink bg-paper px-4 py-2"
    >
      {/* Row: Category pills + prerequisite toggle + source dropdown + clear */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="min-w-[44px] text-[13px] font-semibold uppercase tracking-[0.14em]">
          Category
        </span>
        <div className="flex items-center gap-1 flex-wrap">
          {allCategories.map((cat) => (
            <Toggle
              key={cat}
              label={cat}
              active={selectedCategories.includes(cat)}
              onClick={() => {
                const next = selectedCategories.includes(cat)
                  ? selectedCategories.filter((c) => c !== cat)
                  : [...selectedCategories, cat];
                setCategories(next);
              }}
            />
          ))}
        </div>
      </div>

      {/* Row 2: Prerequisite toggle + Source dropdown + Clear */}
      <div className="flex items-center gap-2 flex-wrap">
        <Toggle
          label="Has Prerequisite"
          active={filters.hasPrerequisite === true}
          onClick={toggleHasPrerequisite}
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
            className="ml-auto h-7 max-sm:h-[23.8px] cursor-pointer border border-ink bg-paper px-2 max-sm:px-[6.8px] text-[13px] max-sm:text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-100 hover:bg-aluminum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Clear All
          </button>
        )}
      </div>
    </div>
  );
}
