import { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router";
import { SearchBar } from "../ui/SearchBar";
import { ListHeader } from "../ui/ListHeader";
import { LoadingState, ErrorState } from "../ui/ViewState";
import { useBestiaryStore } from "../../store/useBestiaryStore";
import { useBestiaryFilters } from "../../hooks/useBestiaryFilters";
import { useBestiarySearch } from "../../hooks/useBestiarySearch";
import { BestiaryFilters } from "./BestiaryFilters";
import { MonsterList } from "./MonsterList";
import { MonsterDetail } from "./MonsterDetail";

export function BestiaryListView() {
  const navigate = useNavigate();
  const { monsterId } = useParams<{ monsterId?: string }>();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const {
    monsters,
    loading,
    error,
    loadMonsters,
    allTypes,
    allSources,
    allEnvironments,
  } = useBestiaryStore();

  // Load monsters on mount if not loaded
  useEffect(() => {
    if (monsters.length === 0 && !loading) {
      loadMonsters();
    }
  }, []);

  const {
    filters,
    filtered,
    hasActiveFilters,
    toggleCrRange,
    toggleType,
    toggleSize,
    setSources,
    setEnvironments,
    clearAll,
  } = useBestiaryFilters(monsters);

  const { query, setQuery, results } = useBestiarySearch(filtered);

  // Find selected monster
  const selectedMonster = monsterId
    ? results.find((m) => m.id === monsterId) ?? null
    : null;

  // Keyboard shortcut: "/" focuses search when detail not open
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (monsterId) return;
      if (e.key === "/" && !(e.target instanceof HTMLInputElement)) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [monsterId]);

  // Prev / Next navigation
  const selectedIndex = monsterId
    ? results.findIndex((m) => m.id === monsterId)
    : -1;

  function handlePrev() {
    if (selectedIndex > 0) {
      navigate(`/bestiary/${results[selectedIndex - 1].id}`);
    }
  }

  function handleNext() {
    if (selectedIndex >= 0 && selectedIndex < results.length - 1) {
      navigate(`/bestiary/${results[selectedIndex + 1].id}`);
    }
  }

  if (loading) {
    return <LoadingState label="Loading bestiary" />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => loadMonsters()} />;
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white text-black">
      <ListHeader
        title="Bestiary"
        count={`${results.length.toLocaleString()} creatures`}
      />

      {/* Search */}
      <SearchBar query={query} onQueryChange={setQuery} placeholder="Search creatures..." />

      {/* Filters */}
      <BestiaryFilters
        filters={filters}
        toggleCrRange={toggleCrRange}
        toggleType={toggleType}
        toggleSize={toggleSize}
        setSources={setSources}
        setEnvironments={setEnvironments}
        hasActiveFilters={hasActiveFilters}
        onClearAll={clearAll}
        allTypes={allTypes()}
        allSources={allSources()}
        allEnvironments={allEnvironments()}
      />

      {/* Monster list */}
      <MonsterList
        monsters={results}
        selectedId={monsterId ?? null}
        onSelect={(monster) => navigate(`/bestiary/${monster.id}`)}
      />

      {/* Detail overlay */}
      {selectedMonster && (
        <MonsterDetail
          monster={selectedMonster}
          onClose={() => navigate("/bestiary")}
          onPrev={selectedIndex > 0 ? handlePrev : undefined}
          onNext={
            selectedIndex < results.length - 1 ? handleNext : undefined
          }
        />
      )}
    </div>
  );
}
