# Decision log — Character Catalog (Task 2)

## 2026-12-15 — Session 1

**Done:**

- Created branch `routing_Vesselredrex` from `routing`
- Installed dependencies and Playwright Chromium, checked dev / lint / test / e2e

**Decision 1: router**

- Choice: React Router
- Why: It has a simpler start and the course theory covers it, so I can focus on the main topic of the task: URL as state and nested layouts.
- Alternatives considered: TanStack Router (type-safe routes and search params, but more setup and fewer learning materials)

**Decision 2: React Router mode**

- Choice: data mode (`createBrowserRouter` + `RouterProvider`)
- Why: Loaders fetch data before the page renders, and the router cancels outdated requests itself, so I don't need to write my own loading state and AbortController logic like in Task 1.
- Alternatives considered: declarative mode (`<BrowserRouter>` + `<Routes>`, data loading in components with `useEffect`)

**Decision 3: URL schema**

- Choice: everything in query params: `/?page=2&search=rick&details=5`
- Why: One URL holds the whole screen state (page, search, selected item), so a copied link restores exactly the same view, and opening or closing details only changes one query param.
- Alternatives considered: `/character/:id?page=2` (details as a nested route), `/:page/:id` (all in the path)

- Added list page with `loader`, pagination synced to `?page=`, invalid page redirect to `?page=1`

- Added search with React Router `<Form method="get">`: search is stored in `?search=`, a new search resets the page to 1

## 2026-12-16 — Type for character details

- **Did:** Added the `CharacterDetails` interface (extends `Character` with `gender`, `origin`, `location`) to `src/api/characters.ts`. The student supplied the type; the AI inserted it.
- **Options considered:** None presented; the type follows from Decision 3 (selected item in `?details=`).
- **Decision & justification:** Unresolved (not student's call) — the AI has not yet asked why these fields were chosen.
- **Concepts explained:** `interface extends`; a type describes only the response fields the app uses and is not checked at runtime.
- **TODO:** Decide how the detail view is rendered through `Outlet` with the `?details=` schema, and where its data and loading state are handled.

- Added master-detail: details are an index child route with its own loader, rendered via `Outlet` beside the list; `?details=id` keeps page and search
- `shouldRevalidate` skips reloading the list when only `details` changes

**Decision 4: E2E scope and structure**

- Choice: inline Playwright specs in `e2e/catalog.spec.ts` that run against the real Rick & Morty API
- Scope: pagination (next + browser back), open and close details, details from a copied URL, search (resets page to 1), empty search, 404 page
- Why: Inline specs are short and easy to read for 4 user flows, so a Page Object would add an extra layer without real benefit; the real API shows the app works the same way a user sees it.
- Alternatives considered: Page Object helpers; mocking the API with `page.route`
- Trade-off: tests depend on the real API, so they can be flaky if the API is slow or down; I check only stable data (page 1 starts with Rick Sanchez, id 2 is Morty Smith) and URL behavior
