import { beforeEach, describe, expect, it, vi } from "vitest";

const storage = (() => {
  let data: Record<string, string> = {};
  return {
    getItem: (key: string) => data[key] ?? null,
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
    clear: () => {
      data = {};
    },
  };
})();
vi.stubGlobal("localStorage", storage);

async function freshStore() {
  const mod = await import("./useThemeStore");
  return mod.useThemeStore;
}

describe("useThemeStore", () => {
  beforeEach(async () => {
    storage.clear();
    document.documentElement.classList.remove("dark");
    vi.resetModules();
  });

  it("defaults to light when nothing is stored", async () => {
    const store = await freshStore();
    expect(store.getState().theme).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("uses the stored theme on load", async () => {
    localStorage.setItem("theme", "dark");
    const store = await freshStore();
    expect(store.getState().theme).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("toggles, persists and updates the html class", async () => {
    const store = await freshStore();
    store.getState().toggleTheme();
    expect(store.getState().theme).toBe("dark");
    expect(localStorage.getItem("theme")).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    store.getState().toggleTheme();
    expect(store.getState().theme).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });
});
