import type { MonsterData } from "../../data/bestiaryTypes";

interface MonsterRowProps {
  monster: MonsterData;
  selected: boolean;
  onClick: () => void;
  even: boolean;
}

export function MonsterRow({ monster, selected, onClick }: MonsterRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={selected ? "true" : undefined}
      className={`group flex h-11 w-full flex-shrink-0 cursor-pointer items-center gap-3 border-b border-black border-l-2 px-4 text-left transition-colors duration-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-black ${
        selected
          ? "border-l-black bg-[#ff6600]"
          : `border-l-transparent hover:bg-[#d4d4d4]`
      }`}
    >
      <span className="flex-1 truncate text-[18.7px] font-medium">{monster.name}</span>

      {/* Desktop metadata */}
      <span className="hidden flex-shrink-0 items-center gap-2 text-[15.8px] sm:flex">
        <span className="border border-black px-1 text-[13px] font-semibold uppercase tracking-[0.14em]">
          CR {monster.cr}
        </span>
        <span>{monster.typeDisplay}</span>
        <span>{monster.sizeDisplay}</span>
      </span>

      {/* Mobile metadata */}
      <span className="flex-shrink-0 text-[15.8px] sm:hidden">
        CR {monster.cr} · {monster.typeDisplay.slice(0, 3)}
      </span>
    </button>
  );
}
