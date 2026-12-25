import { useThemeStore } from "../../store/useThemeStore";

export function ThemeToggle() {
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label="Dark mode"
      className="h-7 cursor-pointer rounded-[2px] border border-ink bg-paper px-2 text-[15.6px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-100 hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <span className="hidden sm:inline">{isDark ? "Dark " : "Light "}</span>
      {isDark ? "●" : "○"}
    </button>
  );
}
