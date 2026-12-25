import React from "react";
import type {
  SpellEntry,
  SpellEntryEntries,
  SpellEntryList,
  SpellEntryTable,
  SpellEntryItem,
} from "../../data/spellTypes";
import { renderTaggedText } from "../../data/tagRenderer";

interface SpellDescriptionProps {
  entries: SpellEntry[];
}

// ── Sub-renderers ─────────────────────────────────────────────────────────────

function renderEntriesBlock(entry: SpellEntryEntries, key: React.Key) {
  return (
    <div key={key} className="flex flex-col gap-2">
      <p className="m-0 text-[13px] font-semibold uppercase tracking-[0.14em]">
        {entry.name}
      </p>
      <SpellDescription entries={entry.entries} />
    </div>
  );
}

function renderListItem(item: string | SpellEntryItem, idx: number) {
  if (typeof item === "string") {
    return (
      <li key={idx} className="text-[18.7px] leading-relaxed">
        {renderTaggedText(item)}
      </li>
    );
  }

  // Named item: type === "item"
  return (
    <li key={idx} className="text-[18.7px] leading-relaxed">
      <span className="font-semibold">{item.name}</span>{" "}
      {item.entries.map((e) =>
        typeof e === "string" ? renderTaggedText(e) : null
      )}
    </li>
  );
}

function renderList(entry: SpellEntryList, key: React.Key) {
  return (
    <ul key={key} className="flex list-disc flex-col gap-1 pl-5">
      {entry.items.map((item, idx) => renderListItem(item, idx))}
    </ul>
  );
}

function renderTable(entry: SpellEntryTable, key: React.Key) {
  return (
    <table key={key} className="w-full border-collapse border border-black">
      {entry.caption && (
        <caption className="pb-1 text-left text-[13px] font-semibold uppercase tracking-[0.14em]">
          {entry.caption}
        </caption>
      )}
      <thead>
        <tr>
          {entry.colLabels.map((label, i) => (
            <th
              key={i}
              className="border-b border-black bg-[#d4d4d4] px-2 py-1 text-left text-[13px] font-semibold uppercase tracking-[0.12em]"
            >
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {entry.rows.map((row, ri) => (
          <tr key={ri}>
            {row.map((cell, ci) => (
              <td
                key={ci}
                className="border-b border-black/30 px-2 py-1 text-[18.7px] tabular-nums"
              >
                {renderTaggedText(cell)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export function SpellDescription({ entries }: SpellDescriptionProps) {
  return (
    <div className="flex flex-col gap-3">
      {entries.map((entry, idx) => {
        if (typeof entry === "string") {
          return (
            <p key={idx} className="m-0 text-[18.7px] leading-relaxed">
              {renderTaggedText(entry)}
            </p>
          );
        }

        switch (entry.type) {
          case "entries":
            return renderEntriesBlock(entry, idx);
          case "list":
            return renderList(entry, idx);
          case "table":
            return renderTable(entry, idx);
          default:
            return null;
        }
      })}
    </div>
  );
}
