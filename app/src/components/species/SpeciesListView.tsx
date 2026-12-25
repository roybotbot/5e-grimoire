import { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router";
import { SearchBar } from "../ui/SearchBar";
import { ListHeader } from "../ui/ListHeader";
import { LoadingState, ErrorState } from "../ui/ViewState";
import { useSpeciesStore } from "../../store/useSpeciesStore";
import { useSpeciesFilters } from "../../hooks/useSpeciesFilters";
import { useSpeciesSearch } from "../../hooks/useSpeciesSearch";
import { SpeciesList } from "./SpeciesList";
import { SpeciesDetail } from "./SpeciesDetail";
import { SpeciesFilters } from "./SpeciesFilters";

export function SpeciesListView() {
  const navigate = useNavigate();
  const { speciesId } = useParams<{ speciesId?: string }>();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const { species, loading, error, loadSpecies, allSources } = useSpeciesStore();

  // Load species on mount if not loaded
  useEffect(() => {
    if (species.length === 0 && !loading) {
      loadSpecies();
    }
  }, []);

  const {
    filters,
    filtered,
    hasActiveFilters,
    toggleSize,
    setSources,
    toggleDarkvision,
    clearAll,
  } = useSpeciesFilters(species);

  const { query, setQuery, results } = useSpeciesSearch(filtered);

  // Find selected species
  const selectedSpecies = speciesId
    ? results.find((s) => s.id === speciesId) ?? null
    : null;

  // Keyboard shortcut: "/" focuses search when detail not open
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (speciesId) return; // detail is open
      if (e.key === "/" && !(e.target instanceof HTMLInputElement)) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [speciesId]);

  // Prev / Next navigation
  const selectedIndex = speciesId ? results.findIndex((s) => s.id === speciesId) : -1;

  function handlePrev() {
    if (selectedIndex > 0) {
      navigate(`/species/${results[selectedIndex - 1].id}`);
    }
  }

  function handleNext() {
    if (selectedIndex >= 0 && selectedIndex < results.length - 1) {
      navigate(`/species/${results[selectedIndex + 1].id}`);
    }
  }

  if (loading) {
    return <LoadingState label="Loading species" />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => loadSpecies()} />;
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-paper">
      <ListHeader
        title="Species"
        count={`${results.length.toLocaleString()} species`}
      />

      {/* Search */}
      <SearchBar ref={searchInputRef} query={query} onQueryChange={setQuery} placeholder="Search species..." />

      {/* Filters */}
      <SpeciesFilters
        filters={filters}
        toggleSize={toggleSize}
        toggleDarkvision={toggleDarkvision}
        setSources={setSources}
        allSources={allSources()}
        hasActiveFilters={hasActiveFilters}
        onClearAll={clearAll}
      />

      {/* Species list */}
      <SpeciesList
        species={results}
        selectedId={speciesId ?? null}
        onSelect={(s) => navigate(`/species/${s.id}`)}
      />

      {/* Detail overlay */}
      {selectedSpecies && (
        <SpeciesDetail
          species={selectedSpecies}
          onClose={() => navigate("/species")}
          onPrev={selectedIndex > 0 ? handlePrev : undefined}
          onNext={selectedIndex < results.length - 1 ? handleNext : undefined}
        />
      )}
    </div>
  );
}
