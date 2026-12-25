import { useEffect } from "react";
import type { SpeciesData } from "../../data/speciesTypes";
import { SpellDescription } from "../spells/SpellDescription";
import { SpecGrid, SpecCell, SpecLabel, SpecValue } from "../ui/signal-spec-grid";
import { Separator } from "../ui/signal-separator";

interface SpeciesDetailProps {
  species: SpeciesData;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function SpeciesDetail({ species, onClose, onPrev, onNext }: SpeciesDetailProps) {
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
              {species.name}
            </h2>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto pb-8">
          <SpecGrid className="mx-4 mt-4 grid-cols-2 border border-black">
            <SpecCell>
              <SpecLabel>Size</SpecLabel>
              <SpecValue>{species.sizeDisplay}</SpecValue>
            </SpecCell>
            <SpecCell>
              <SpecLabel>Speed</SpecLabel>
              <SpecValue>{species.speedDisplay}</SpecValue>
            </SpecCell>
            <SpecCell>
              <SpecLabel>Darkvision</SpecLabel>
              <SpecValue>
                {species.darkvision !== null ? `${species.darkvision} ft` : "—"}
              </SpecValue>
            </SpecCell>
            <SpecCell>
              <SpecLabel>Source</SpecLabel>
              <SpecValue>{species.source}</SpecValue>
            </SpecCell>
          </SpecGrid>

          <Separator className="mx-4 my-4 w-auto" />

          {species.traits.length > 0 && (
            <div className="px-4 text-[18.7px]">
              <SpellDescription entries={species.traits} />
            </div>
          )}

          <Separator className="mx-4 my-4 w-auto" />

          <div className="px-4 text-[15.8px] uppercase tracking-[0.12em]">
            Source: {species.source}
            {species.page ? ` p. ${species.page}` : ""}
          </div>
        </div>
      </div>
    </>
  );
}
