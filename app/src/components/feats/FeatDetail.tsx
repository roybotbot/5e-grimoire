import { useEffect } from "react";
import type { FeatData } from "../../data/featTypes";
import { Badge } from "../ui/signal-badge";
import {
  InstrumentPanel,
  InstrumentPanelContent,
  InstrumentPanelFooter,
} from "../ui/signal-instrument-panel";
import { SpellDescription } from "../spells/SpellDescription";

interface FeatDetailProps {
  feat: FeatData;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function FeatDetail({ feat, onClose, onPrev, onNext }: FeatDetailProps) {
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

  return (
    <>
      {/* Backdrop (desktop only) */}
      <div
        className="fixed inset-0 z-40 hidden bg-black/50 lg:block"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed inset-y-0 right-0 z-50 flex w-full flex-col border-l-[1.5px] border-black bg-white shadow-[-6px_0_0_0_#000] animate-[slideIn_120ms_linear] sm:w-[80%] lg:w-[65%]">
        {/* Top bar */}
        <div className="flex h-12 flex-shrink-0 items-center justify-between border-b border-black px-4">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex h-7 flex-shrink-0 cursor-pointer items-center justify-center border border-black px-2 text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-100 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              aria-label="Close"
            >
              ← Back
            </button>
            <span className="truncate text-[23px] font-semibold">{feat.name}</span>
          </div>

          <Badge variant="outline" className="ml-2 flex-shrink-0">
            {feat.categoryDisplay}
          </Badge>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto pb-8">
          <InstrumentPanel className="m-4 flex flex-col">
            <InstrumentPanelContent className="flex flex-col gap-4 bg-white">
              {feat.prerequisite && (
                <div className="border border-black border-l-4 p-3">
                  <div className="mb-1 text-[13px] font-semibold uppercase tracking-[0.14em]">
                    Prerequisite
                  </div>
                  <div className="text-[18.7px]">{feat.prerequisite}</div>
                </div>
              )}

              <div className="text-[18.7px]">
                <SpellDescription entries={feat.entries} />
              </div>
            </InstrumentPanelContent>

            <InstrumentPanelFooter className="text-[15.8px]">
              Source: {feat.source}
              {feat.page ? ` p. ${feat.page}` : ""}
            </InstrumentPanelFooter>
          </InstrumentPanel>
        </div>
      </div>
    </>
  );
}
