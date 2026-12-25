import { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router";
import { SearchBar } from "../ui/SearchBar";
import { ListHeader } from "../ui/ListHeader";
import { LoadingState, ErrorState } from "../ui/ViewState";
import { useFeatStore } from "../../store/useFeatStore";
import { useFeatFilters } from "../../hooks/useFeatFilters";
import { useFeatSearch } from "../../hooks/useFeatSearch";
import { FeatFilters } from "./FeatFilters";
import { FeatList } from "./FeatList";
import { FeatDetail } from "./FeatDetail";

export function FeatListView() {
  const navigate = useNavigate();
  const { featId } = useParams<{ featId?: string }>();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const { feats, loading, error, loadFeats, allCategories, allSources } = useFeatStore();

  // Load feats on mount if not loaded
  useEffect(() => {
    if (feats.length === 0 && !loading) {
      loadFeats();
    }
  }, []);

  const {
    filters,
    filtered,
    hasActiveFilters,
    setCategories,
    setSources,
    toggleHasPrerequisite,
    clearAll,
  } = useFeatFilters(feats);

  const { query, setQuery, results } = useFeatSearch(filtered);

  // Find selected feat
  const selectedFeat = featId
    ? results.find((f) => f.id === featId) ?? null
    : null;

  // Keyboard shortcut: "/" focuses search when detail not open
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (featId) return; // detail is open
      if (e.key === "/" && !(e.target instanceof HTMLInputElement)) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [featId]);

  // Prev / Next navigation
  const selectedIndex = featId ? results.findIndex((f) => f.id === featId) : -1;

  function handlePrev() {
    if (selectedIndex > 0) {
      navigate(`/feats/${results[selectedIndex - 1].id}`);
    }
  }

  function handleNext() {
    if (selectedIndex >= 0 && selectedIndex < results.length - 1) {
      navigate(`/feats/${results[selectedIndex + 1].id}`);
    }
  }

  if (loading) {
    return <LoadingState label="Loading feats" />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => loadFeats()} />;
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white text-black">
      <ListHeader
        title="Feats"
        count={`${results.length.toLocaleString()} feats`}
      />

      {/* Search */}
      <SearchBar ref={searchInputRef} query={query} onQueryChange={setQuery} placeholder="Search feats..." />

      {/* Filters */}
      <FeatFilters
        filters={filters}
        setCategories={setCategories}
        setSources={setSources}
        toggleHasPrerequisite={toggleHasPrerequisite}
        allCategories={allCategories()}
        allSources={allSources()}
        hasActiveFilters={hasActiveFilters}
        onClearAll={clearAll}
      />

      {/* Feat list */}
      <FeatList
        feats={results}
        selectedId={featId ?? null}
        onSelect={(feat) => navigate(`/feats/${feat.id}`)}
      />

      {/* Detail overlay */}
      {selectedFeat && (
        <FeatDetail
          feat={selectedFeat}
          onClose={() => navigate("/feats")}
          onPrev={selectedIndex > 0 ? handlePrev : undefined}
          onNext={selectedIndex < results.length - 1 ? handleNext : undefined}
        />
      )}
    </div>
  );
}
