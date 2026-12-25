import type { FeatData } from "../../data/featTypes";

interface FeatRowProps {
  feat: FeatData;
  selected: boolean;
  onClick: () => void;
  even: boolean;
}

export function FeatRow({ feat, selected, onClick }: FeatRowProps) {
  const prereqText = feat.prerequisite
    ? feat.prerequisite.length > 30
      ? feat.prerequisite.slice(0, 30) + "…"
      : feat.prerequisite
    : null;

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
      <span className="flex-1 truncate text-[18.7px] font-bold">{feat.name}</span>

      {/* Desktop metadata: category + prerequisite */}
      <span className="hidden flex-shrink-0 items-center gap-2 text-[15.8px] sm:flex">
        <span className="uppercase tracking-[0.12em]">{feat.categoryDisplay}</span>
        {prereqText && (
          <>
            <span aria-hidden="true">/</span>
            <span>{prereqText}</span>
          </>
        )}
      </span>

      {/* Mobile metadata: category only */}
      <span className="flex-shrink-0 text-[15.8px] uppercase tracking-[0.12em] sm:hidden">
        {feat.categoryDisplay}
      </span>
    </button>
  );
}
