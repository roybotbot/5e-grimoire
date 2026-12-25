import { getSchoolCode } from "../../data/schools";
import { getSchoolColor, getSchoolTextColor } from "../../data/schoolColors";
import type { SpellData } from "../../data/spellTypes";
import { useSavedSpellsStore } from "../../store/useSavedSpellsStore";

interface SpellRowProps {
  spell: SpellData;
  selected: boolean;
  onClick: () => void;
  even: boolean;
}

function levelLabel(level: number): string {
  return level === 0 ? "C" : String(level);
}

export function SpellRow({ spell, selected, onClick, even }: SpellRowProps) {
  const schoolCode = getSchoolCode(spell.schoolIndex);
  const lvl = levelLabel(spell.level);

  const { isSaved, add, remove } = useSavedSpellsStore();
  const saved = isSaved(spell.id);

  // Selection is carried by orange fill, a heavier left rule and aria-current.
  const rowStyle = selected
    ? "bg-[#ff6600] text-on-orange border-l-4 border-l-ink"
    : `border-l-4 border-l-transparent hover:bg-aluminum ${even ? "bg-aluminum/40" : "bg-paper"}`;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={selected ? "true" : undefined}
      className={`group flex h-11 w-full flex-shrink-0 cursor-pointer items-center gap-3 border-b border-ink/20 pl-3 pr-4 text-left transition-colors duration-100 ease-linear focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink ${rowStyle}`}
    >
      {/* School color dot; the school code beside the name carries the same information in text */}
      <span
        aria-hidden="true"
        style={{ background: getSchoolColor(spell.schoolIndex) }}
        className="size-[9.2px] flex-shrink-0 rounded-full border border-ink"
      />

      <span className="min-w-0 flex-1 truncate text-[18.7px] font-semibold sm:w-80 sm:flex-none">
        {spell.name}
      </span>

      {/* Level sits right after the name so a column of levels scans down the list */}
      <span
        aria-label={`Level ${lvl}`}
        style={{
          background: getSchoolColor(spell.schoolIndex),
          color: getSchoolTextColor(spell.schoolIndex),
        }}
        className="flex h-6 w-7 flex-shrink-0 items-center justify-center rounded-[2px] border border-ink text-[15.8px] font-semibold tabular-nums"
      >
        {lvl}
      </span>

      {/* Desktop stats: fixed columns right after the name so they line up row to row */}
      <span className="hidden flex-shrink-0 items-center gap-4 text-[15.8px] tabular-nums sm:flex">
        <span className="w-10">{schoolCode}</span>
        <span className="w-32 truncate">{spell.castingTime}</span>
        <span className="w-64 truncate" title={spell.range}>
          {spell.range}
        </span>
      </span>

      {/* Mobile stats */}
      <span className="flex-shrink-0 text-[15.8px] sm:hidden">{schoolCode}</span>

      {/* Save/unsave bookmark button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          saved ? remove(spell.id) : add(spell.id);
        }}
        className={`ml-auto flex-shrink-0 cursor-pointer px-1 text-[20.2px] focus-visible:outline-2 focus-visible:outline-ink ${
          saved ? "opacity-100" : "opacity-60 group-hover:opacity-100"
        }`}
        aria-label={saved ? "Unsave spell" : "Save spell"}
      >
        {saved ? "★" : "☆"}
      </button>
    </button>
  );
}
