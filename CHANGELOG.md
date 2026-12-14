# Decision log — Weather Dashboard (Task 1)

## 2026-12-14 — Session 1

**Done:**

- Created repo from template, branch `functional-components_Vesselredrex`
- Installed Node 24 + pnpm, checked lint / format / tests / husky: lint 0 errors, format OK, 1 smoke test passed; pre-commit runs verify:harness, lint and format

**Learned:**

- Why the project uses pnpm and Node 24: the project requires them (`engines: node >=24`, `.nvmrc`, `only-allow pnpm`), so every student and CI builds the project the same way
- What husky pre-commit does: it runs checks before every commit; if a check fails, the commit is blocked, so broken or unformatted code doesn't get into the repo
- What `verify:harness` does: checks that the AI instruction files and the `AI-COACH-RULES` blocks in the source code are present and not removed

## 2026-12-14 — Session 2

**Done:**

- Added `types.ts` (Units, Status, SavedLocation) and app layout with 3 sections
- Added `SearchBar`: controlled city input (useState), units selector, submit calls `onSearch(city, units)`

**Learned:**

- Controlled input: the input value is stored in React state (`value={city}`), and every change updates the state through `onChange`, so React always knows what is in the field
- Why `event.preventDefault()` in form submit: by default the browser reloads the page when a form is submitted; `preventDefault()` stops this, so the app keeps its state and handles the search with JavaScript
- Why SearchBar keeps its own input state and only sends the final city to App: App does not need every typed letter, only the final city and units after Search is clicked; this keeps SearchBar self-contained and easier to test

## 2026-12-14 — Decision: weather fetching inline vs custom hook

**Options:** A) inline `useEffect` in App; B) custom hook `useWeather`
**My choice:** B — custom hook `useWeather`
**Why:** I want App to stay short and only show the UI, while all fetching logic (loading, error, abort) lives in one place. The hook can also be tested separately and reused later for refetching saved locations.
