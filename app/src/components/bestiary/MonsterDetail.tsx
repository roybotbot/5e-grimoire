import { useEffect } from "react";
import type { MonsterData, MonsterFeature } from "../../data/bestiaryTypes";
import { SpellDescription } from "../spells/SpellDescription";
import { Badge } from "../ui/signal-badge";
import {
  InstrumentPanel,
  InstrumentPanelContent,
  InstrumentPanelFooter,
  InstrumentPanelHeader,
  InstrumentPanelLabel,
  InstrumentPanelTitle,
} from "../ui/signal-instrument-panel";
import {
  Readout,
  ReadoutBody,
  ReadoutHeader,
  ReadoutKey,
  ReadoutRow,
  ReadoutValue,
} from "../ui/signal-readout";
import { SpecCell, SpecGrid, SpecLabel, SpecValue } from "../ui/signal-spec-grid";

interface MonsterDetailProps {
  monster: MonsterData;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

// ── Ability score helpers ─────────────────────────────────────────────────────

const ABILITIES: { key: keyof MonsterData["abilities"]; label: string }[] = [
  { key: "str", label: "STR" },
  { key: "dex", label: "DEX" },
  { key: "con", label: "CON" },
  { key: "int", label: "INT" },
  { key: "wis", label: "WIS" },
  { key: "cha", label: "CHA" },
];

function abilityModifier(score: number): string {
  const mod = Math.floor((score - 10) / 2);
  return mod >= 0 ? `(+${mod})` : `(${mod})`;
}

// ── Sub-components ────────────────────────────────────────────────────────────

function PropRow({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <ReadoutRow>
      <ReadoutKey>{label}</ReadoutKey>
      <ReadoutValue className="max-w-[28rem] text-right text-[15.8px] font-normal">
        {value}
      </ReadoutValue>
    </ReadoutRow>
  );
}

function FeatureSection({
  title,
  features,
}: {
  title: string;
  features: MonsterFeature[];
}) {
  if (!features || features.length === 0) return null;
  return (
    <section className="flex flex-col gap-2">
      <h2 className="m-0 border-b border-black pb-1 text-[13px] font-semibold uppercase tracking-[0.14em]">
        {title}
      </h2>
      {features.map((feature, idx) => (
        <div key={idx} className="flex flex-col gap-1">
          <span className="text-[18.7px] font-bold">{feature.name}</span>
          <div className="text-[18.7px]">
            <SpellDescription entries={feature.entries} />
          </div>
        </div>
      ))}
    </section>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export function MonsterDetail({
  monster,
  onClose,
  onPrev,
  onNext,
}: MonsterDetailProps) {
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

  const hasDefenses = [
    monster.saves,
    monster.skills,
    monster.resist,
    monster.immune,
    monster.conditionImmune,
    monster.senses,
    monster.languages,
  ].some(Boolean);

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
            <span className="truncate text-[23px] font-semibold">{monster.name}</span>
          </div>

          <Badge variant="outline" className="ml-2 flex-shrink-0">
            CR {monster.cr}
          </Badge>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto pb-8">
          <InstrumentPanel className="m-4">
            <InstrumentPanelHeader>
              <div className="min-w-0">
                <InstrumentPanelLabel>
                  {monster.sizeDisplay} {monster.typeDisplay}, {monster.alignment}
                </InstrumentPanelLabel>
                <InstrumentPanelTitle className="text-[31.7px] leading-tight">
                  {monster.name}
                </InstrumentPanelTitle>
              </div>
            </InstrumentPanelHeader>

            <InstrumentPanelContent className="flex flex-col gap-4">
              {/* Core stats */}
              <SpecGrid className="border border-black">
                {monster.ac && (
                  <SpecCell className="p-3">
                    <SpecLabel>AC</SpecLabel>
                    <SpecValue className="text-[18.7px]">{monster.ac}</SpecValue>
                  </SpecCell>
                )}
                {monster.hp && (
                  <SpecCell className="p-3">
                    <SpecLabel>HP</SpecLabel>
                    <SpecValue className="text-[18.7px]">{monster.hp}</SpecValue>
                  </SpecCell>
                )}
                {monster.speed && (
                  <SpecCell className="p-3">
                    <SpecLabel>Speed</SpecLabel>
                    <SpecValue className="text-[18.7px]">{monster.speed}</SpecValue>
                  </SpecCell>
                )}
              </SpecGrid>

              {/* Ability scores */}
              <SpecGrid className="!grid-cols-3 border border-black sm:!grid-cols-6">
                {ABILITIES.map(({ key, label }) => {
                  const score = monster.abilities[key];
                  return (
                    <SpecCell key={key} className="p-2 text-center">
                      <SpecLabel>{label}</SpecLabel>
                      <SpecValue className="text-[18.7px] font-semibold">
                        {score}
                      </SpecValue>
                      <div className="text-[15.8px] tabular-nums">
                        {abilityModifier(score)}
                      </div>
                    </SpecCell>
                  );
                })}
              </SpecGrid>

              {/* Optional properties */}
              {hasDefenses && (
                <Readout>
                  <ReadoutHeader>Properties</ReadoutHeader>
                  <ReadoutBody>
                    <PropRow label="Saving Throws" value={monster.saves} />
                    <PropRow label="Skills" value={monster.skills} />
                    <PropRow label="Damage Resistances" value={monster.resist} />
                    <PropRow label="Damage Immunities" value={monster.immune} />
                    <PropRow
                      label="Condition Immunities"
                      value={monster.conditionImmune}
                    />
                    <PropRow label="Senses" value={monster.senses} />
                    <PropRow label="Languages" value={monster.languages} />
                  </ReadoutBody>
                </Readout>
              )}

              {/* Feature sections */}
              <FeatureSection title="Traits" features={monster.traits} />
              <FeatureSection title="Actions" features={monster.actions} />
              <FeatureSection title="Reactions" features={monster.reactions} />
              <FeatureSection
                title="Legendary Actions"
                features={monster.legendaryActions}
              />
            </InstrumentPanelContent>

            <InstrumentPanelFooter className="flex flex-col gap-2 text-[15.8px]">
              <div>
                Source: {monster.source}
                {monster.page ? ` p. ${monster.page}` : ""}
              </div>

              {monster.environment.length > 0 && (
                <div className="flex flex-wrap items-center gap-1">
                  <span className="mr-1 text-[13px] font-semibold uppercase tracking-[0.14em]">
                    Environment
                  </span>
                  {monster.environment.map((env) => (
                    <Badge key={env} variant="outline">
                      {env}
                    </Badge>
                  ))}
                </div>
              )}
            </InstrumentPanelFooter>
          </InstrumentPanel>
        </div>
      </div>
    </>
  );
}
