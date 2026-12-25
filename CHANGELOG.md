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

7. **Routing: TanStack Router, code-based.** Routes are declared by hand in `src/router.tsx`
   (`createRootRoute` / `createRoute`); no Vite plugin and no generated `routeTree.gen.ts`
   to exclude from lint, format and coverage. Two pages: `/` (products) and `/cart`.
8. **Cart summary: a flyout panel on the right.** It lives in the root layout, so it stays
   available on every page; it opens from the header cart button and closes with ✕,
   the overlay or Escape.
9. **Theme: React Context, light by default, saved in `localStorage`.** The theme changes
   rarely and is read by a few components, so a Context is enough. The provider sets
   `data-theme` on `<html>` in a `useEffect` (the only allowed direct DOM access); Tailwind's
   `dark:` variant reacts to that attribute. The choice survives a reload.

10. **Cart persistence: Zustand `persist` middleware.** Only `items` are saved (`partialize`),
    not the actions. On load, `merge` validates the stored data and drops anything broken:
    unknown product ids, non-positive or non-integer quantities, wrong shapes. Broken JSON
    is ignored, so a bad `localStorage` value cannot crash the app.

11. **E2E: inline Playwright specs in `e2e/shop.spec.ts`.** Four journeys from F9: add to cart
    and change quantity (plus the flyout total and removing a line), cart persists across
    navigation and after a reload, theme toggle that survives a reload. Inline steps, because
    the suite is small and a Page Object would add a layer without real reuse. Role-based
    locators and web-first assertions, no fixed timeouts. Tests run against the built app
    (`pnpm build && pnpm preview` in `webServer`); data is local, so the suite is stable.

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

> **2026-12-23 — Note:** decisions 7 and 8 were added to `CHANGELOG.md` directly, not through the
> AI-maintained record. The router, layout, pages, hooks, `formatPrice`, `QuantityStepper` and the
> cart line/total/flyout components were not written in this AI session; recorded as found.

## 2026-12-23 — Reuse shared stepper and price formatter

- **Did:** Applied the student's supplied code: `ProductCard` uses `formatPrice`, and
  `AddToCartControl` renders `QuantityStepper` instead of its own buttons. `pnpm lint` and
  `pnpm test` pass; `pnpm build` fails in `RootLayout.tsx` (`CartBadge` does not accept `onClick`
  yet); `pnpm format` fails on 13 new files with double quotes.
- **Options considered:** None new; a refactor within decisions 5, 6 and 8.
- **Decision & justification:** Unresolved (not student's call) — the reason for extracting the shared
  component was not asked before the change; asked afterwards.
- **Concepts explained:** None yet; asked the student which components re-render on a quantity change.
- **TODO:** Make `CartBadge` a button that accepts `onClick`; connect the router in the app entry;
  run `pnpm format:fix`; unit tests for the store and components.

## 2026-12-23 — Connect the router in `App`

- **Did:** Applied the student's supplied code: `App` renders `RouterProvider`, and the unit smoke
  test waits for the products page with `findByRole`. The student turned `CartBadge` into a button
  with `onClick`, which fixed the build. `pnpm lint`, `pnpm build`, `pnpm test` pass; `pnpm format`
  fails on 14 files. `e2e/example.spec.ts` was left for the student to update and still expects the
  old heading; E2E was not run.
- **Options considered:** Covered by decision 7 (TanStack Router, code-based).
- **Decision & justification:** Follows decision 7 above.
- **Concepts explained:** `getByRole` checks once, `findByRole` retries until the element appears;
  the router renders the matched page asynchronously.
- **TODO:** Run `pnpm format:fix`; update and run the E2E smoke spec; decide the testing strategy and
  the E2E scope and structure.

> **2026-12-23 — Note:** decision 9 was added to `CHANGELOG.md` directly, not through the
> AI-maintained record. `src/theme/` and `ThemeToggle.tsx` were not written in this AI session;
> recorded as found.

## 2026-12-23 — Connect the theme provider and toggle

- **Did:** Applied the student's supplied code: `App` wraps the router in `ThemeProvider`, and
  `RootLayout` shows `ThemeToggle` next to `CartBadge`. `pnpm lint`, `pnpm build`, `pnpm test` pass;
  `pnpm format` fails on the four new theme files. The toggle was not checked in a browser.
- **Options considered:** Covered by decision 9 (theme in Context).
- **Decision & justification:** Follows decision 9 — "The theme changes rarely and is read by a few
  components, so a Context is enough."
- **Concepts explained:** `useEffect` usually runs after the browser paints, so a saved dark theme can
  flash light on reload.
- **TODO:** Run `pnpm format:fix`; check the toggle in the browser; write the full Context-vs-store
  rationale (Feature 6); cart persistence; theme and store tests; update the E2E smoke spec.

> **2026-12-23 — Note:** decision 10 was added to `CHANGELOG.md` directly, not through the
> AI-maintained record. `cartStorage.ts` was not written in this AI session; recorded as found.

## 2026-12-23 — Persist the cart

- **Did:** Applied the student's supplied code: `useCartStore` is wrapped in `persist`; the actions
  are unchanged. `pnpm lint`, `pnpm build`, `pnpm test` pass; `pnpm format` fails on
  `cartStorage.ts`. A one-off script loaded the store with valid data, broken JSON, an unknown id,
  bad quantities and wrong shapes: valid items were restored and the rest dropped without a crash.
  Repeated ids are not filtered out.
- **Options considered:** `persist` middleware, own store subscription, custom hook; criteria: where
  the sync logic lives, rehydration on load, testability (`docs/state-management.md`).
- **Decision & justification:** Follows decisions 1 and 10 — "Only `items` are saved (`partialize`),
  not the actions"; "a bad `localStorage` value cannot crash the app."
- **Concepts explained:** `persist` writes after each `set` and merges saved data on load; the store is
  a module singleton, so its state carries over between tests in one file.
- **TODO:** Run `pnpm format:fix`; decide how to treat repeated ids; decide the testing strategy and
  E2E scope; store, component and theme tests; Context-vs-store rationale (Feature 6).

## 2026-12-23 — Prepare the unit-test environment

- **Did:** Applied the student's supplied line: `vitest.setup.ts` replaces `window.scrollTo` with an
  empty function, because jsdom does not implement it. The student added the helpers `renderApp`
  (fresh router with in-memory history) and `resetState` in `src/test/`; not written in this AI
  session, recorded as found. No new tests yet.
- **Options considered:** Testing store logic directly vs through components; criteria: what breaks on
  a refactor, what the user sees, how state is reset between tests (`docs/README.md`).
- **Decision & justification:** Unresolved (not student's call) — the question was asked in the
  previous step and has not been answered yet; needed before the tests are written.
- **Concepts explained:** `persist` writes on every `setState`, so the order of the reset steps decides
  what is left in `localStorage`.
- **TODO:** Record the testing strategy; check the order of steps in `resetState`; run
  `pnpm format:fix`; write store, component and theme tests; E2E scope; Feature 6 rationale.

- Unit tests (Vitest + RTL): store actions and selectors (including an immutability check),
  storage validation, `useCartLines`, theme context, the add-to-cart control (with a React
  `Profiler` test proving that only the changed control re-renders), the cart flyout,
  the cart page and routing. Coverage: statements XX%.

## Context vs store

**Theme → React Context.** The theme is one small value (`light` / `dark`) that changes rarely,
only when the user clicks the toggle. Context is built into React, needs no library, and its
main drawback — every consumer re-renders when the value changes — does not matter here:
a theme change _should_ repaint the whole app anyway. The provider also owns the only allowed
DOM side effect: setting `data-theme` on `<html>` in a `useEffect`.

**Cart → Zustand store.** The cart changes often (every add / +/− / remove), it is read in
many places (each product card, the header badge, the flyout, the cart page), and it needs
persistence. In Context, every change would re-render all consumers. With the store, each
component subscribes to its own slice through a selector — a card's control reads only its own
quantity, the badge only the total count — so adding one item re-renders just those parts.
A unit test with React `Profiler` proves that the other cards do not re-render. The store also
gives the `persist` middleware for `localStorage` and keeps cart logic outside React
components, so it can be tested without rendering.

**Rule I followed:** rarely changing, app-wide UI settings → Context; frequently changing
shared data that many components read in parts → a store with selectors.

- Deploy: Vercel (separate project), `vercel.json` rewrites every path to `index.html`
  so a reload on `/cart` works.
