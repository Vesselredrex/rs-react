# Decision log — Mini-shop (Task 3)

## Session 1 — 2026-12-22

### Steps

- Created `state-management_Vesselredrex` from `state-management`, installed dependencies,
  checked that the starter passes lint, tests and build.
- Installed Zustand, TanStack Router and Tailwind CSS; connected Tailwind to Vite.

### Decisions

1. **State library: Zustand.** Small API without a Provider or boilerplate; selector hooks
   (`useCartStore((s) => s.items)`) give each component a subscription to only its slice;
   the built-in `persist` middleware covers cart persistence (F7).
   Trade-off: no Immer by default, so every `set()` must return new objects — no direct mutation.
   Noted: pairs with TanStack Query in Task 4.
2. **Products source: local `products.json`.** The task is about state, not data fetching;
   local data makes unit and E2E tests deterministic and offline.
   Trade-off: I prepare the data and images myself.
3. **Router: TanStack Router.** I used React Router in Task 2 and want to learn a second
   approach; it has type-safe routes and search params.
   Trade-off: a new API to learn.
4. **Styling: Tailwind CSS v4.** Fast way to build a polished UI; the `dark:` variant can be tied
   to the `data-theme` attribute that the theme Context sets.
   Trade-off: an extra dependency and long class lists. It is a utility CSS framework,
   not a component library (MUI/AntD are forbidden).
5. **Store shape: two stores** — `useProductsStore` (catalog) and `useCartStore` (cart).
   Each store has one responsibility; `persist` can wrap only the cart; each store is tested
   on its own.
6. **Cart items as an array `{ id, quantity }[]`.** Easy to render in order and easy to read;
   lookups use `find`/`map`, which is fine for a small cart.

## 2026-12-22 — Connect Tailwind CSS to Vite

- **Did:** Added the `@tailwindcss/vite` import and `tailwindcss()` to `plugins` in `vite.config.ts`;
  restored the project's Oxfmt style after an editor-side reformat switched the file to double quotes.
  `pnpm format`, `pnpm lint`, `pnpm build` pass.
- **Options considered:** Covered by the styling decision above (Tailwind CSS v4).
- **Decision & justification:** Follows decision 4 — "Fast way to build a polished UI; the `dark:`
  variant can be tied to the `data-theme` attribute that the theme Context sets."
- **Concepts explained:** A Vite plugin hooks into the dev server and build pipeline; Tailwind v4's
  plugin scans source files for class names and generates only the CSS that is used.
- **TODO:** Import Tailwind in the app's CSS entry and confirm a utility class renders.

> **2026-12-22 — Note:** the Session 1 entries above were not written in this AI session; recorded as
> found.

## 2026-12-22 — Wire cart controls into the UI

- **Did:** Rendered `AddToCartControl` under the price in `ProductCard` and `CartBadge` in the
  `App` header. `pnpm lint`, `pnpm build`, `pnpm test` pass; `pnpm format` fails on four files with
  double quotes (editor-side formatter), left for the student to fix.
- **Options considered:** Covered by decisions 5 (two stores) and 6 (`{ id, quantity }[]` items).
- **Decision & justification:** Follows decisions 5 and 6 above.
- **Concepts explained:** Each component subscribes to its own slice via a selector
  (`selectQuantity(id)`, `selectItemCount`), so changing one product's quantity re-renders only the
  components whose selected value changed.
- **TODO:** Fix the editor formatter and run `pnpm format:fix`; unit tests for the cart store and
  both components (coverage bar).

> **2026-12-22 — Note:** decisions 5 and 6, `useCartStore.ts`, `AddToCartControl.tsx` and
> `CartBadge.tsx` were not written in this AI session; recorded as found.

- Added `useCartStore` (add / remove / set quantity / clear) with immutable updates and
  selectors `selectItemCount` and `selectQuantity(id)`; each card's control subscribes only to
  its own quantity, so adding an item re-renders just that control and the header badge.
