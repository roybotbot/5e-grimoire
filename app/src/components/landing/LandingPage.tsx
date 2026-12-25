import { Link } from "react-router";
import { StatusIndicator } from "../ui/signal-status-indicator";

interface Entry {
  id: string;
  label: string;
  description: string;
  active: boolean;
  to?: string;
}

const ENTRIES: Entry[] = [
  { id: "spells", label: "spells", description: "reference", active: true, to: "/spells" },
  { id: "species", label: "species", description: "reference", active: true, to: "/species" },
  { id: "classes", label: "classes", description: "reference", active: true, to: "/classes" },
  { id: "feats", label: "feats", description: "reference", active: true, to: "/feats" },
  { id: "bestiary", label: "bestiary", description: "reference", active: true, to: "/bestiary" },
  { id: "items", label: "items", description: "coming soon", active: false },
];

const ROW_BASE =
  "grid grid-cols-[3rem_1fr_auto] items-stretch border-b border-black last:border-b-0";
const INDEX_CELL =
  "flex items-center justify-center border-r border-black text-[13px] font-semibold tracking-[0.14em] tabular-nums";

export function LandingPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-white px-4">
      <div className="w-full max-w-md">
        <header className="mb-4">
          <p className="m-0 text-[13px] font-semibold uppercase tracking-[0.14em]">
            Reference unit
          </p>
          <h1 className="m-0 mt-2 text-[57.6px] font-semibold leading-none">
            5e Grimoire
          </h1>
          <p className="m-0 mt-2 text-[15.8px] uppercase tracking-[0.12em]">
            spell reference for 5th edition
          </p>
        </header>

        <nav
          aria-label="Reference sections"
          className="border-[1.5px] border-black bg-white"
        >
          <div className="flex items-center justify-between border-b border-black bg-black px-3 py-2 text-[13px] uppercase tracking-[0.14em] text-white">
            <span>Index</span>
            <span className="tabular-nums">{ENTRIES.length} entries</span>
          </div>
          {ENTRIES.map((entry, i) => {
            const index = String(i + 1).padStart(2, "0");
            if (entry.active && entry.to) {
              return (
                <Link
                  key={entry.id}
                  to={entry.to}
                  className={`${ROW_BASE} no-underline transition-colors duration-100 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-black`}
                >
                  <span
                    className={`${INDEX_CELL} ${i === 0 ? "bg-[#ff6600] text-black" : ""}`}
                  >
                    {index}
                  </span>
                  <span className="px-3 py-3 text-[18.7px] font-semibold uppercase tracking-[0.12em]">
                    {entry.label}
                  </span>
                  <span className="flex items-center px-3 text-[13px] uppercase tracking-[0.12em]">
                    {entry.description}
                  </span>
                </Link>
              );
            }

            return (
              <div
                key={entry.id}
                className={`${ROW_BASE} bg-[#d4d4d4]`}
                aria-disabled="true"
              >
                <span className={INDEX_CELL}>{index}</span>
                <span className="px-3 py-3 text-[18.7px] font-semibold uppercase tracking-[0.12em]">
                  {entry.label}
                </span>
                <span className="flex items-center px-3">
                  <StatusIndicator status="offline">
                    <span className="uppercase">{entry.description}</span>
                  </StatusIndicator>
                </span>
              </div>
            );
          })}
        </nav>
      </div>

      <p className="absolute bottom-4 m-0 w-full px-4 text-center text-[13px] uppercase tracking-[0.12em]">
        5e Grimoire — digital reference for products you already own
      </p>
    </div>
  );
}
