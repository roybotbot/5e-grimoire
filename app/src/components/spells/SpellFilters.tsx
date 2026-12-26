import { useState } from "react";
import { Toggle } from "../ui/Toggle";
import { MultiDropdown } from "../ui/MultiDropdown";
import { SCHOOL_DISPLAY_ABBR } from "../../data/schools";
import type { FilterGroup, FilterState } from "../../hooks/useSpellFilters";
import type { CastingTimeCategory } from "../../data/spellTypes";

const LABEL = "min-w-8 text-[13px] font-semibold uppercase tracking-[0.14em]";

const LEVELS = [
  { label: "C", value: 0, title: "Cantrip" },
  { label: "1", value: 1 },
  { label: "2", value: 2 },
  { label: "3", value: 3 },
  { label: "4", value: 4 },
  { label: "5", value: 5 },
  { label: "6", value: 6 },
  { label: "7", value: 7 },
  { label: "8", value: 8 },
  { label: "9", value: 9 },
];

const SCHOOLS = Object.entries(SCHOOL_DISPLAY_ABBR).map(([index, abbr]) => ({
  index,
  abbr,
}));

const CASTING_TIMES: { label: string; value: CastingTimeCategory }[] = [
  { label: "Action", value: "action" },
  { label: "Bonus", value: "bonus" },
  { label: "Reaction", value: "reaction" },
  { label: "Minute+", value: "minute+" },
];

const DAMAGE_TYPES = [
  "acid",
  "cold",
  "fire",
  "force",
  "lightning",
  "necrotic",
  "poison",
  "psychic",
  "radiant",
  "thunder",
];

interface SpellFiltersProps {
  filters: FilterState;
  toggleLevel: (level: number) => void;
  toggleSchool: (school: string) => void;
  toggleCastingTime: (ct: CastingTimeCategory) => void;
  toggleConcentration: () => void;
  toggleRitual: () => void;
  setClasses: (classes: string[]) => void;
  setComponents: (components: string[]) => void;
  setDamageTypes: (damageTypes: string[]) => void;
  setSources: (sources: string[]) => void;
  allClasses: string[];
  allSources: string[];
  hasActiveFilters: boolean;
  onClearFilter: (group: FilterGroup) => void;
  onClearAll: () => void;
}

function FilterClearButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  if (!active) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      className="h-7 max-sm:h-[23.8px] cursor-pointer rounded-[2px] border border-ink bg-paper px-2 max-sm:px-[6.8px] text-[13px] max-sm:text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-100 ease-linear hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      aria-label={`Clear ${label} filter`}
      title={`Clear ${label} filter`}
    >
      Clear
    </button>
  );
}

export function SpellFilters({
  filters,
  toggleLevel,
  toggleSchool,
  toggleCastingTime,
  toggleConcentration,
  toggleRitual,
  setClasses,
  setComponents,
  setDamageTypes,
  setSources,
  allClasses,
  allSources,
  hasActiveFilters,
  onClearFilter,
  onClearAll,
}: SpellFiltersProps) {
  const [expanded, setExpanded] = useState(false);

  const selectedClasses = filters.classes ? Array.from(filters.classes) : [];
  const selectedComponents = filters.components ? Array.from(filters.components) : [];
  const selectedDamageTypes = filters.damageTypes ? Array.from(filters.damageTypes) : [];
  const selectedSources = filters.sources ? Array.from(filters.sources) : [];

  return (
    <div className="relative z-10 flex flex-shrink-0 flex-col gap-1.5 border-b border-ink bg-paper px-4 py-2">
      {/* Row 1: Level */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className={LABEL}>Level</span>
        <div className="flex items-center gap-1 flex-wrap">
          {LEVELS.map(({ label, value, title }) => (
            <Toggle
              key={value}
              label={label}
              active={filters.levels?.has(value) ?? false}
              onClick={() => toggleLevel(value)}
              title={title}
            />
          ))}
          <FilterClearButton
            label="level"
            active={(filters.levels?.size ?? 0) > 0}
            onClick={() => onClearFilter("levels")}
          />
        </div>
      </div>

      {/* Row 2: School | Time */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={LABEL}>School</span>
          <div className="flex items-center gap-1 flex-wrap">
            {SCHOOLS.map(({ index, abbr }) => (
              <Toggle
                key={index}
                label={abbr}
                active={filters.schools?.has(index) ?? false}
                onClick={() => toggleSchool(index)}
                title={index.charAt(0).toUpperCase() + index.slice(1)}
              />
            ))}
            <FilterClearButton
              label="school"
              active={(filters.schools?.size ?? 0) > 0}
              onClick={() => onClearFilter("schools")}
            />
          </div>
        </div>

        <div className="w-px self-stretch bg-ink" />

        <div className="flex items-center gap-2 flex-wrap">
          <span className={LABEL}>Time</span>
          <div className="flex items-center gap-1 flex-wrap">
            {CASTING_TIMES.map(({ label, value }) => (
              <Toggle
                key={value}
                label={label}
                active={filters.castingTimes?.has(value) ?? false}
                onClick={() => toggleCastingTime(value)}
              />
            ))}
            <FilterClearButton
              label="time"
              active={(filters.castingTimes?.size ?? 0) > 0}
              onClick={() => onClearFilter("castingTimes")}
            />
          </div>
        </div>
      </div>

      {/* Row 3: Class dropdown | Conc. | Ritual | More | Clear All */}
      <div className="flex items-center gap-2 flex-wrap">
        <MultiDropdown
          label="Class"
          options={allClasses}
          selected={selectedClasses}
          onChange={setClasses}
        />
        <FilterClearButton
          label="class"
          active={selectedClasses.length > 0}
          onClick={() => onClearFilter("classes")}
        />
        <Toggle
          label="Conc."
          active={filters.concentration === true}
          onClick={toggleConcentration}
          title="Concentration"
        />
        <Toggle
          label="Ritual"
          active={filters.ritual === true}
          onClick={toggleRitual}
        />
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="h-7 max-sm:h-[23.8px] cursor-pointer rounded-[2px] border border-ink bg-paper px-2 max-sm:px-[6.8px] text-[13px] max-sm:text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-100 ease-linear hover:bg-aluminum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {expanded ? "Less ▴" : "More ▾"}
        </button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearAll}
            className="ml-auto h-7 max-sm:h-[23.8px] cursor-pointer rounded-[2px] border border-ink bg-paper px-2 max-sm:px-[6.8px] text-[13px] max-sm:text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-100 ease-linear hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Expanded row: Components | Damage | Source */}
      {expanded && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className={LABEL}>Comp.</span>
          <div className="flex items-center gap-1">
            {["V", "S", "M"].map((comp) => (
              <Toggle
                key={comp}
                label={comp}
                active={selectedComponents.includes(comp)}
                onClick={() => {
                  const next = selectedComponents.includes(comp)
                    ? selectedComponents.filter((c) => c !== comp)
                    : [...selectedComponents, comp];
                  setComponents(next);
                }}
                title={
                  comp === "V" ? "Verbal" : comp === "S" ? "Somatic" : "Material"
                }
              />
            ))}
            <FilterClearButton
              label="component"
              active={selectedComponents.length > 0}
              onClick={() => onClearFilter("components")}
            />
          </div>

          <MultiDropdown
            label="Damage"
            options={DAMAGE_TYPES}
            selected={selectedDamageTypes}
            onChange={setDamageTypes}
          />
          <FilterClearButton
            label="damage"
            active={selectedDamageTypes.length > 0}
            onClick={() => onClearFilter("damageTypes")}
          />

          <MultiDropdown
            label="Source"
            options={allSources}
            selected={selectedSources}
            onChange={setSources}
          />
          <FilterClearButton
            label="source"
            active={selectedSources.length > 0}
            onClick={() => onClearFilter("sources")}
          />
        </div>
      )}
    </div>
  );
}
