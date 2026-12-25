import { getSchoolColor } from "../../data/schoolColors";
import { SchoolMark } from "./SchoolMark";

interface SpellHeaderProps {
  name: string;
  level: number;
  schoolIndex: string;
  schoolName: string;
}

function levelOrdinal(level: number): string {
  if (level === 0) return "Cantrip";
  if (level === 1) return "1st-level";
  if (level === 2) return "2nd-level";
  if (level === 3) return "3rd-level";
  return `${level}th-level`;
}

export function SpellHeader({ name, level, schoolIndex, schoolName }: SpellHeaderProps) {
  const levelBox = level === 0 ? "C" : String(level);
  const levelLabel = levelOrdinal(level);

  return (
    <div className="w-full border-b border-black bg-white">
      <div
        aria-hidden="true"
        style={{ background: getSchoolColor(schoolIndex) }}
        className="h-2 w-full border-b border-black"
      />
      <div className="flex items-start justify-between px-4 pb-2 pt-4">
        <h2 className="m-0 flex-1 pr-3 text-[31.7px] font-semibold uppercase leading-tight tracking-[0.04em]">
          {name}
        </h2>

        {/* Level box */}
        <div
          aria-label={levelLabel}
          className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[2px] border-[1.5px] border-black text-[25.9px] font-semibold"
        >
          {levelBox}
        </div>
      </div>

      <div className="flex items-center gap-2 px-4 pb-3">
        <SchoolMark schoolIndex={schoolIndex} title={schoolName} />
        <span className="text-[15.8px] uppercase tracking-[0.12em]">
          {levelLabel} · {schoolName}
        </span>
      </div>
    </div>
  );
}
