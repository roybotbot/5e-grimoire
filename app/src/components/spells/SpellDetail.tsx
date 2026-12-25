import { useEffect } from "react";
import type { SpellData } from "../../data/spellTypes";
import { SpellHeader } from "./SpellHeader";
import { SpellStatsGrid } from "./SpellStatsGrid";
import { SpellDescription } from "./SpellDescription";
import { SchoolMark } from "./SchoolMark";
import { useSavedSpellsStore } from "../../store/useSavedSpellsStore";
import { Badge } from "../ui/signal-badge";
import { Button } from "../ui/signal-button";
import {
  InstrumentPanel,
  InstrumentPanelContent,
  InstrumentPanelFooter,
  InstrumentPanelLabel,
} from "../ui/signal-instrument-panel";
import {
  Readout,
  ReadoutBody,
  ReadoutHeader,
  ReadoutKey,
  ReadoutRow,
  ReadoutValue,
} from "../ui/signal-readout";

interface SpellDetailProps {
  spell: SpellData;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function SpellDetail({ spell, onClose, onPrev, onNext }: SpellDetailProps) {
  const { isSaved, add, remove } = useSavedSpellsStore();
  const saved = isSaved(spell.id);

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

  const componentsDisplay = spell.components.join(", ");

  return (
    <>
      {/* Backdrop (desktop only) */}
      <div
        className="fixed inset-0 z-40 hidden bg-black/60 lg:block"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className="fixed inset-y-0 right-0 z-50 flex w-full animate-[slideIn_120ms_linear] flex-col border-l-[1.5px] border-black bg-white shadow-[-3px_0_0_rgba(0,0,0,0.16)] sm:w-[80%] lg:w-[65%]"
      >
        {/* Top bar */}
        <div className="flex h-12 flex-shrink-0 items-center justify-between gap-3 border-b border-black bg-white px-4">
          <div className="flex min-w-0 items-center gap-2">
            <Button
              variant="outline"
              size="xs"
              onClick={onClose}
              aria-label="Close"
            >
              ← Back
            </Button>
            <span className="truncate text-[23px] font-semibold uppercase tracking-[0.12em]">
              {spell.name}
            </span>
            <Button
              // "destructive" is the black-filled variant; orange stays on the selected list row.
              variant={saved ? "destructive" : "outline"}
              size="xs"
              onClick={() => (saved ? remove(spell.id) : add(spell.id))}
              aria-label={saved ? "Unsave spell" : "Save spell"}
              aria-pressed={saved}
              className="ml-2 flex-shrink-0"
            >
              <span aria-hidden="true">{saved ? "★" : "☆"}</span>
              <span>{saved ? "Saved" : "Save"}</span>
            </Button>
          </div>

          <div className="flex flex-shrink-0 items-center gap-2">
            <SchoolMark schoolIndex={spell.schoolIndex} title={spell.school} />
            <span className="text-[15.8px] uppercase tracking-[0.12em]">{spell.school}</span>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto bg-[#d4d4d4] p-4">
          <InstrumentPanel className="bg-white">
            <SpellHeader
              name={spell.name}
              level={spell.level}
              schoolIndex={spell.schoolIndex}
              schoolName={spell.school}
            />

            <div className="mt-3 pb-3">
              <SpellStatsGrid
                castingTime={spell.castingTime}
                range={spell.range}
                duration={spell.duration}
                components={componentsDisplay}
                material={spell.material}
              />
            </div>

            <InstrumentPanelContent className="border-t border-black">
              <InstrumentPanelLabel className="mb-2">Description</InstrumentPanelLabel>
              <SpellDescription entries={spell.description} />

              {/* At Higher Levels */}
              {spell.higherLevel && spell.higherLevel.length > 0 && (
                <Readout className="mt-4">
                  <ReadoutHeader>At Higher Levels</ReadoutHeader>
                  <ReadoutBody>
                    <SpellDescription entries={spell.higherLevel} />
                  </ReadoutBody>
                </Readout>
              )}
            </InstrumentPanelContent>

            <InstrumentPanelFooter>
              <Readout>
                <ReadoutHeader>Record</ReadoutHeader>
                <ReadoutBody>
                  {spell.classes.length > 0 && (
                    <ReadoutRow>
                      <ReadoutKey>Classes</ReadoutKey>
                      <ReadoutValue className="text-right">
                        {spell.classes.join(", ")}
                      </ReadoutValue>
                    </ReadoutRow>
                  )}
                  <ReadoutRow>
                    <ReadoutKey>Tags</ReadoutKey>
                    <ReadoutValue className="flex flex-wrap justify-end gap-1">
                      {!spell.concentration && !spell.ritual && <span>None</span>}
                      {spell.concentration && <Badge variant="outline">Concentration</Badge>}
                      {spell.ritual && <Badge variant="outline">Ritual</Badge>}
                    </ReadoutValue>
                  </ReadoutRow>
                  <ReadoutRow>
                    <ReadoutKey>Source</ReadoutKey>
                    <ReadoutValue>
                      {spell.source}
                      {spell.page ? ` p. ${spell.page}` : ""}
                    </ReadoutValue>
                  </ReadoutRow>
                </ReadoutBody>
              </Readout>
            </InstrumentPanelFooter>
          </InstrumentPanel>
        </div>
      </div>
    </>
  );
}
