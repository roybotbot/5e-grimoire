import { getSchoolCode } from "../../data/schools";
import { getSchoolColor } from "../../data/schoolColors";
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
    ? "bg-[#ff6600] text-black border-l-4 border-l-black"
    : `border-l-4 border-l-transparent hover:bg-[#d4d4d4] ${even ? "bg-[#d4d4d4]/40" : "bg-white"}`;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={selected ? "true" : undefined}
      className={`group flex h-11 w-full flex-shrink-0 cursor-pointer items-center gap-3 border-b border-black/20 pl-3 pr-4 text-left transition-colors duration-100 ease-linear focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-black ${rowStyle}`}
    >
      {/* School color dot; the code at the right carries the same information in text */}
      <span
        aria-hidden="true"
        style={{ background: getSchoolColor(spell.schoolIndex) }}
        className="size-2 flex-shrink-0 rounded-full border border-black"
      />

      <span className="flex-1 truncate text-[18.7px] font-semibold">{spell.name}</span>

      {/* Save/unsave bookmark button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          saved ? remove(spell.id) : add(spell.id);
        }}
        className={`flex-shrink-0 cursor-pointer px-1 text-[20.2px] focus-visible:outline-2 focus-visible:outline-black ${
          saved ? "opacity-100" : "opacity-60 group-hover:opacity-100"
        }`}
        aria-label={saved ? "Unsave spell" : "Save spell"}
      >
        {saved ? "★" : "☆"}
      </button>

      {/* Desktop metadata */}
      <span className="hidden flex-shrink-0 items-center gap-3 text-[15.8px] tabular-nums sm:flex">
        <span>{lvl}</span>
        <span>{schoolCode}</span>
        <span>{spell.castingTime}</span>
        <span>{spell.range}</span>
      </span>

      {/* Mobile metadata */}
      <span className="flex-shrink-0 text-[15.8px] sm:hidden">
        {lvl} · {schoolCode}
      </span>
    </button>
  );
}
