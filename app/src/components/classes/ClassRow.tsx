import type { ClassData } from "../../data/classTypes";

interface ClassRowProps {
  classData: ClassData;
  selected: boolean;
  onClick: () => void;
  even: boolean;
}

export function ClassRow({ classData, selected, onClick, even }: ClassRowProps) {
  const hitDie = `d${classData.hitDie}`;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={selected ? "true" : undefined}
      className={`group flex h-11 w-full flex-shrink-0 cursor-pointer items-center gap-3 border-b border-ink px-4 text-left transition-colors duration-100 ease-linear focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink ${selected ? 'bg-[#ff6600] text-on-orange' : even ? 'bg-aluminum/40 hover:bg-aluminum' : 'bg-paper hover:bg-aluminum'}`}
    >
      <span className="flex-1 truncate text-[18.7px] font-semibold">{classData.name}</span>

      <span className="hidden flex-shrink-0 items-center gap-3 text-[15.8px] tabular-nums sm:flex">
        <span>{hitDie}</span>
        <span>{classData.primaryAbility}</span>
        {classData.casterProgression && <span>{classData.casterProgression}</span>}
      </span>

      <span className="flex-shrink-0 text-[15.8px] tabular-nums sm:hidden">{hitDie}</span>
    </button>
  );
}
