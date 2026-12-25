import { forwardRef } from "react";

interface SearchBarProps {
  query: string;
  onQueryChange: (q: string) => void;
  placeholder?: string;
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  function SearchBar({ query, onQueryChange, placeholder = "Search..." }, ref) {
    return (
      <div className="px-4 py-2 border-b border-ink bg-paper">
        <div className="flex items-stretch border border-ink bg-paper focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink">
          <span
            aria-hidden="true"
            className="flex items-center border-r border-ink bg-aluminum px-3 text-[13px] font-semibold uppercase tracking-[0.12em]"
          >
            Search
          </span>
          <input
            ref={ref}
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={placeholder}
            aria-label="Search"
            className="h-11 w-full bg-transparent px-3 text-[18.7px] outline-none placeholder:text-ink/50"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange("")}
              className="flex items-center border-l border-ink px-3 text-[13px] font-semibold uppercase tracking-[0.12em] cursor-pointer hover:bg-ink hover:text-paper"
              aria-label="Clear search"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    );
  }
);
