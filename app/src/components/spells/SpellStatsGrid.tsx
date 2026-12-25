import { SpecGrid, SpecCell, SpecLabel, SpecValue } from "../ui/signal-spec-grid";

interface SpellStatsGridProps {
  castingTime: string;
  range: string;
  duration: string;
  components: string;
  material?: string;
}

export function SpellStatsGrid({
  castingTime,
  range,
  duration,
  components,
  material,
}: SpellStatsGridProps) {
  const componentDisplay = material ? `${components} (${material})` : components;
  const cells = [
    { label: "Casting Time", value: castingTime },
    { label: "Range", value: range },
    { label: "Duration", value: duration },
    { label: "Components", value: componentDisplay },
  ];

  return (
    <SpecGrid className="mx-4 border border-black sm:grid-cols-2">
      {cells.map(({ label, value }) => (
        <SpecCell key={label} className="px-3 py-2">
          <SpecLabel>{label}</SpecLabel>
          <SpecValue className="!mt-1 !text-[18.7px]">{value}</SpecValue>
        </SpecCell>
      ))}
    </SpecGrid>
  );
}
