import { getSchoolCode } from "../../data/schools";
import { getSchoolColor, getSchoolTextColor } from "../../data/schoolColors";

interface SchoolMarkProps {
  schoolIndex: string;
  /** Full school name, shown to assistive tech and as a tooltip. */
  title?: string;
}

/** Bordered square in the school color, carrying the 3-letter code so color is never the only signal. */
export function SchoolMark({ schoolIndex, title }: SchoolMarkProps) {
  return (
    <span
      title={title}
      style={{
        background: getSchoolColor(schoolIndex),
        color: getSchoolTextColor(schoolIndex),
      }}
      className="inline-flex h-5 w-8 flex-shrink-0 items-center justify-center rounded-[2px] border border-black text-[13px] font-semibold uppercase tracking-[0.14em]"
    >
      {getSchoolCode(schoolIndex)}
    </span>
  );
}
