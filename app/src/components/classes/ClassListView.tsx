import { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router";
import { SearchBar } from "../ui/SearchBar";
import { ListHeader } from "../ui/ListHeader";
import { LoadingState, ErrorState } from "../ui/ViewState";
import { useClassStore } from "../../store/useClassStore";
import { useClassSearch } from "../../hooks/useClassSearch";
import { ClassList } from "./ClassList";
import { ClassDetail } from "./ClassDetail";

export function ClassListView() {
  const navigate = useNavigate();
  const { classId } = useParams<{ classId?: string }>();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const { classes, loading, error, loadClasses } = useClassStore();

  // Load classes on mount if not loaded
  useEffect(() => {
    if (classes.length === 0 && !loading) {
      loadClasses();
    }
  }, []);

  const { query, setQuery, results } = useClassSearch(classes);

  // Find selected class
  const selectedClass = classId
    ? results.find((c) => c.id === classId) ?? null
    : null;

  // Keyboard shortcut: "/" focuses search when detail not open
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (classId) return; // detail is open
      if (e.key === "/" && !(e.target instanceof HTMLInputElement)) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [classId]);

  // Prev / Next navigation
  const selectedIndex = classId ? results.findIndex((c) => c.id === classId) : -1;

  function handlePrev() {
    if (selectedIndex > 0) {
      navigate(`/classes/${results[selectedIndex - 1].id}`);
    }
  }

  function handleNext() {
    if (selectedIndex >= 0 && selectedIndex < results.length - 1) {
      navigate(`/classes/${results[selectedIndex + 1].id}`);
    }
  }

  if (loading) {
    return <LoadingState label="Loading classes" />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={() => loadClasses()} />;
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white">
      <ListHeader
        title="Classes"
        count={`${results.length.toLocaleString()} classes`}
      />

      {/* Search */}
      <SearchBar ref={searchInputRef} query={query} onQueryChange={setQuery} placeholder="Search classes…" />

      {/* Class list */}
      <ClassList
        classes={results}
        selectedId={classId ?? null}
        onSelect={(classData) => navigate(`/classes/${classData.id}`)}
      />

      {/* Detail overlay */}
      {selectedClass && (
        <ClassDetail
          classData={selectedClass}
          onClose={() => navigate("/classes")}
          onPrev={selectedIndex > 0 ? handlePrev : undefined}
          onNext={selectedIndex < results.length - 1 ? handleNext : undefined}
        />
      )}
    </div>
  );
}
