# Signal Grammar remake of 5e Grimoire

**Status:** Draft, awaiting approval
**Branch:** `signal-grammar` (worktree `.claude/worktrees/signal-grammar`)

## Intent

Change the visual identity of the 5e Grimoire app (`app/`) to the Signal Grammar design system from `~/Projects/signal-grammar-ui` (spec: `docs/superpowers/specs/2026-08-03-signal-grammar-design-system-design.md` in that repo). The user wants a full identity change, not a test of the design system.

## Goals

- Every screen (landing, spells, species, classes, feats, bestiary, list and detail) uses Signal's visual grammar: light industrial theme, 4-color palette, one mono font, square corners, 1–1.5px black hairlines, flat panels, linear 100–150ms motion.
- Reference data reads as instrumentation: rows as `SpecGrid`, stat blocks as `Readout`, detail panes as `InstrumentPanel`, state as `StatusIndicator`.
- Existing behavior is unchanged: routes, search, filters, stores, loaders, saved spells, tests.

## Non-goals

- No new features, no data changes, no routing changes.
- No dark theme (Signal has none in its first pass).
- No Radix or other primitive library; Base UI only.

## Anti-goals

- A token-only reskin that keeps the old layout and calls it done.
- Adding colors beyond orange `#ff6600`, black, white, aluminum `#d4d4d4`.
- Orange used for more than one dominant element per view.
- Meaning carried by color alone.

## Constraints

- Grimoire is Vite + React 19 + Tailwind 4. Signal's source is Next.js; code is copied, not installed.
- New dependency: `@base-ui/react` (Signal's primitive layer). Lucide only if Signal components need it. State both in the PR.
- Signal's stages 4–5 (Dialog, Popover, Command, Combobox, Sheet) are not built upstream. Grimoire's `ConfirmDialog` and `MultiDropdown` get Signal styling on Base UI primitives directly, following Signal's `cn-*` conventions.
- Accessibility per the Signal spec: visible black focus outline, WCAG 2.2 AA contrast, 44px touch targets, reduced-motion respected.
- The app deploys to `docs/` (GitHub Pages). Build must still pass: `npm run build`.

## Approaches

- **A. Port Signal into `app/` and rebuild screens. CHOSEN.** Copy `style-signal.css` and the needed Base UI components into `app/src/components/ui`, then rebuild each screen from them. Most work; only way to get the real structure.
- B. shadcn CLI against a local registry. Rejected: registry is a local Next.js build, CLI needs Vite setup, and screens still need rebuilding.
- C. Token-only reskin. Rejected: looks like Signal but lacks its structure.

## Decisions

Made by the user:
- Visual identity change, strict Signal.
- Approach A.

My calls (check these):
1. **Spell school color coding is removed.** `data/schoolColors.ts` and its three uses (`SpellRow`, `SpellDetail`, `SpellHeader`) are replaced by an uppercase text label plus a short monochrome mark per school (for example `EVO`). Reason: Signal allows 4 colors and forbids color-only meaning. Monsters have no color coding today.
2. **Orange marks the selected row or the one primary command in a view.** Nothing else.
3. **Port only the components grimoire needs** (Button, Badge, Card, Separator, Kbd, Input, Checkbox, Switch, Select, Tabs, Table, Tooltip, Pagination, Collapsible/Accordion, Toggle, Readout, SpecGrid, StatusIndicator, InstrumentPanel, Dialog/AlertDialog), not all 70.
4. **Layout follows Signal's instrument bench:** indexed command rail, main workspace, paper-white readout column; mobile collapses the rail to horizontal navigation.
5. **Fonts:** Inter and DM Sans are removed; Signal's mono stack is used. `app/public/fonts` files for them are deleted if unused afterward.
6. **Tests:** existing tests keep passing. Component tests that assert old class names or markup are updated, not deleted. New shared components get focused tests.

## Phases (each ends with build, lint, tests green and a screenshot for review)

1. Foundation: add `@base-ui/react`; port Signal tokens/CSS into `globals.css`; app shell with command rail.
2. Shared UI: port the components in call 3; restyle `SearchBar`, `Toggle`, `MultiDropdown`, `ConfirmDialog`.
3. Spells (list, filters, row, detail, header, saved spells). Removes school colors.
4. Species, classes, feats, bestiary.
5. Landing page, cleanup, deploy build check.

## Left to the builder

File-level breakdown, exact component API shapes, school mark glyph set, responsive breakpoints, and the screenshot tooling (Signal's `capture-signal.mts` is a reference).
