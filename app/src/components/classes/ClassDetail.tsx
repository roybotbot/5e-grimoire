import { useEffect } from "react";
import type { ClassData } from "../../data/classTypes";
import { SpellDescription } from "../spells/SpellDescription";
import { Readout, ReadoutHeader, ReadoutBody, ReadoutRow, ReadoutKey, ReadoutValue } from "../ui/signal-readout";
import { SpecGrid, SpecCell, SpecLabel, SpecValue } from "../ui/signal-spec-grid";
import { Badge } from "../ui/signal-badge";

interface ClassDetailProps {
  classData: ClassData;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2 border-b border-black pb-1 text-[13px] font-semibold uppercase tracking-[0.14em]">
      {children}
    </div>
  );
}

export function ClassDetail({ classData, onClose, onPrev, onNext }: ClassDetailProps) {
  // Keyboard navigation
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" || e.key === "Backspace") {
        onClose();
      } else if (e.key === "ArrowUp" && onPrev) {
        e.preventDefault();
        onPrev();
      } else if (e.key === "ArrowDown" && onNext) {
        e.preventDefault();
        onNext();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onPrev, onNext]);

  const hitDie = `d${classData.hitDie}`;

  // Group features by level
  const featuresByLevel = classData.classFeatures.reduce<
    Record<number, typeof classData.classFeatures>
  >((acc, feature) => {
    if (!acc[feature.level]) acc[feature.level] = [];
    acc[feature.level].push(feature);
    return acc;
  }, {});
  const sortedLevels = Object.keys(featuresByLevel)
    .map(Number)
    .sort((a, b) => a - b);

  // Skill proficiency display
  const skillsDisplay = classData.skillChoices
    ? `Choose ${classData.skillChoices.count} from ${classData.skillChoices.from.join(", ")}`
    : "None";

  // Spellcasting display
  const spellcastingDisplay = classData.spellcastingAbility
    ? classData.casterProgression
      ? `${classData.spellcastingAbility} (${classData.casterProgression})`
      : classData.spellcastingAbility
    : "None";

  return (
    <>
      {/* Backdrop (desktop only) */}
      <div
        className="fixed inset-0 z-40 hidden bg-black/40 lg:block"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed inset-y-0 right-0 z-50 flex w-full animate-[slideIn_120ms_linear] flex-col border-l-[1.5px] border-black bg-white shadow-[-4px_0_0_#000] sm:w-[80%] lg:w-[65%]">
        {/* Top bar */}
        <div className="flex h-12 flex-shrink-0 items-center justify-between border-b border-black bg-white px-4">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex h-7 flex-shrink-0 cursor-pointer items-center border border-black bg-white px-2 text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-100 ease-linear hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              aria-label="Close"
            >
              ← Back
            </button>
            <h2 className="m-0 truncate text-[23px] font-semibold uppercase tracking-[0.12em]">
              {classData.name}
            </h2>
          </div>

          <Badge variant="outline">{hitDie}</Badge>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto pb-8">
          {/* Summary */}
          <div className="border-b border-black px-4 py-4">
            <SectionHeading>Summary</SectionHeading>
            <SpecGrid className="grid-cols-2 border border-black">
              <SpecCell>
                <SpecLabel>Hit Die</SpecLabel>
                <SpecValue>{hitDie}</SpecValue>
              </SpecCell>
              <SpecCell>
                <SpecLabel>Primary Ability</SpecLabel>
                <SpecValue>{classData.primaryAbility}</SpecValue>
              </SpecCell>
              <SpecCell>
                <SpecLabel>Saving Throws</SpecLabel>
                <SpecValue>{classData.savingThrows.join(", ")}</SpecValue>
              </SpecCell>
              <SpecCell>
                <SpecLabel>Spellcasting</SpecLabel>
                <SpecValue>{spellcastingDisplay}</SpecValue>
              </SpecCell>
            </SpecGrid>
          </div>

          {/* Proficiencies */}
          <div className="border-b border-black px-4 py-4">
            <Readout>
              <ReadoutHeader className="px-3 py-2 text-[13px] font-semibold uppercase tracking-[0.14em]">
                Proficiencies
              </ReadoutHeader>
              <ReadoutBody>
                <ReadoutRow className="gap-4 px-3 py-2">
                  <ReadoutKey className="text-[13px] uppercase tracking-[0.14em]">Armor</ReadoutKey>
                  <ReadoutValue className="text-right text-[15.8px]">
                    {classData.armorProficiencies.join(", ") || "None"}
                  </ReadoutValue>
                </ReadoutRow>
                <ReadoutRow className="gap-4 border-t border-black px-3 py-2">
                  <ReadoutKey className="text-[13px] uppercase tracking-[0.14em]">Weapons</ReadoutKey>
                  <ReadoutValue className="text-right text-[15.8px]">
                    {classData.weaponProficiencies.join(", ") || "None"}
                  </ReadoutValue>
                </ReadoutRow>
                <ReadoutRow className="gap-4 border-t border-black px-3 py-2">
                  <ReadoutKey className="text-[13px] uppercase tracking-[0.14em]">Skills</ReadoutKey>
                  <ReadoutValue className="text-right text-[15.8px]">{skillsDisplay}</ReadoutValue>
                </ReadoutRow>
              </ReadoutBody>
            </Readout>
          </div>

          {/* Subclasses */}
          {classData.subclasses.length > 0 && (
            <div className="border-b border-black px-4 py-4">
              <SectionHeading>Subclasses</SectionHeading>
              <div className="flex flex-wrap gap-1.5">
                {classData.subclasses.map((sub) => (
                  <Badge key={sub.name} variant="outline">
                    {sub.name}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Class Features */}
          {sortedLevels.length > 0 && (
            <div className="px-4 py-4">
              <SectionHeading>Class Features</SectionHeading>
              <div className="flex flex-col gap-6">
                {sortedLevels.map((level) => (
                  <div key={level}>
                    <div className="mb-2 inline-block bg-black px-2 py-0.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-white">
                      Level {level}
                    </div>
                    <div className="flex flex-col gap-4">
                      {featuresByLevel[level].map((feature) => (
                        <div key={`${level}-${feature.name}`}>
                          <div className="mb-1.5 text-[18.7px] font-bold">
                            {feature.name}
                          </div>
                          {feature.entries.length > 0 && (
                            <div className="text-[18.7px]">
                              <SpellDescription entries={feature.entries} />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
