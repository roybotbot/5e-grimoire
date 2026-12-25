import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useSpellStore } from "../../store/useSpellStore";
import { useSavedSpellsStore } from "../../store/useSavedSpellsStore";
import { useSpellFilters } from "../../hooks/useSpellFilters";
import { useSpellSearch } from "../../hooks/useSpellSearch";
import { SearchBar } from "../ui/SearchBar";
import { SpellFilters } from "./SpellFilters";
import { SpellList } from "./SpellList";
import { SpellDetail } from "./SpellDetail";
import { ConfirmDialog } from "../ui/ConfirmDialog";
import { ListHeader } from "../ui/ListHeader";
import { LoadingState, ErrorState } from "../ui/ViewState";
import { Toggle } from "../ui/Toggle";
import { Button } from "../ui/signal-button";

export function SpellListView() {
  const navigate = useNavigate();
  const { spellId } = useParams<{ spellId?: string }>();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const { spells, loading, error, loadSpells, allClasses, allSources } = useSpellStore();
  const { savedIds, clear } = useSavedSpellsStore();

  const [showSaved, setShowSaved] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Load spells on mount if not loaded
  useEffect(() => {
    if (spells.length === 0 && !loading) {
      loadSpells();
    }
  }, []);

  // Filter to saved spells first if in saved view
  const baseSpells = showSaved
    ? spells.filter((s) => savedIds.includes(s.id))
    : spells;

  const {
    filters,
    filtered,
    hasActiveFilters,
    toggleLevel,
    toggleSchool,
    toggleCastingTime,
    toggleConcentration,
    toggleRitual,
    setClasses,
    setComponents,
    setDamageTypes,
    setSources,
    clearFilter,
    clearAll,
  } = useSpellFilters(baseSpells);

  const { query, setQuery, results } = useSpellSearch(filtered);

  // Find selected spell
  const selectedSpell = spellId
    ? results.find((s) => s.id === spellId) ?? null
    : null;

  // Keyboard shortcut: "/" focuses search when detail not open
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (spellId) return; // detail is open
      if (e.key === "/" && !(e.target instanceof HTMLInputElement)) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [spellId]);

  // Prev / Next navigation
  const selectedIndex = spellId ? results.findIndex((s) => s.id === spellId) : -1;

  function handlePrev() {
    if (selectedIndex > 0) {
      navigate(`/spells/${results[selectedIndex - 1].id}`);
    }
  }

  function handleNext() {
    if (selectedIndex >= 0 && selectedIndex < results.length - 1) {
      navigate(`/spells/${results[selectedIndex + 1].id}`);
    }
  }

  if (loading) {
    return <LoadingState label="Loading spells" />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => loadSpells()} />;
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-paper">
      <ListHeader
        title="Spells"
        count={
          showSaved
            ? `${results.length.toLocaleString()} saved`
            : `${results.length.toLocaleString()} spells`
        }
        actions={
          // Clear All is shown in saved view when there are saved spells
          showSaved && savedIds.length > 0 ? (
            <Button variant="outline" size="xs" onClick={() => setShowClearConfirm(true)}>
              Clear All
            </Button>
          ) : undefined
        }
      >
        {/* All / Saved toggle */}
        <div className="flex items-center gap-1">
          <Toggle label="All" active={!showSaved} onClick={() => setShowSaved(false)} />
          <Toggle
            label={savedIds.length > 0 ? `Saved ${savedIds.length}` : "Saved"}
            active={showSaved}
            onClick={() => setShowSaved(true)}
          />
        </div>
      </ListHeader>

      {/* Search */}
      <SearchBar query={query} onQueryChange={setQuery} placeholder="Search spells..." />

      {/* Filters */}
      <SpellFilters
        filters={filters}
        toggleLevel={toggleLevel}
        toggleSchool={toggleSchool}
        toggleCastingTime={toggleCastingTime}
        toggleConcentration={toggleConcentration}
        toggleRitual={toggleRitual}
        setClasses={setClasses}
        setComponents={setComponents}
        setDamageTypes={setDamageTypes}
        setSources={setSources}
        allClasses={allClasses()}
        allSources={allSources()}
        hasActiveFilters={hasActiveFilters}
        onClearFilter={clearFilter}
        onClearAll={clearAll}
      />

      {/* Spell list */}
      <SpellList
        spells={results}
        selectedId={spellId ?? null}
        onSelect={(spell) => navigate(`/spells/${spell.id}`)}
      />

      {/* Detail overlay */}
      {selectedSpell && (
        <SpellDetail
          spell={selectedSpell}
          onClose={() => navigate("/spells")}
          onPrev={selectedIndex > 0 ? handlePrev : undefined}
          onNext={selectedIndex < results.length - 1 ? handleNext : undefined}
        />
      )}

      {/* Clear all confirm dialog */}
      {showClearConfirm && (
        <ConfirmDialog
          message="Clear all saved spells?"
          onConfirm={() => {
            clear();
            setShowClearConfirm(false);
          }}
          onCancel={() => setShowClearConfirm(false)}
        />
      )}
    </div>
  );
}
