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

**2026-12-14 — Note:** Student asked for the incomplete weather hook to be fixed all at once; returned to the next implementation decision instead.

## 2026-12-14 — Weather effect cleanup

- **Did:** Chose the cleanup approach for weather requests.
- **Options considered:** Abort an in-flight request with `AbortController`, or let it finish and ignore its result using an active flag. Criteria: whether the API accepts an abort signal, preventing stale results, and testing cleanup. Reading: `docs/hooks.md` → Basic Hooks → `useEffect`.
- **Decision & justification:** Declined — chose `AbortController` but gave no reason. Justification still owed.
- **Concepts explained:** Effect cleanup can abort a request when a new query arrives or the component unmounts.
- **TODO:** Complete and test the hook; justification for this choice is still owed.

## 2026-12-14 — Weather request errors

- **Did:** Chose how the weather hook will expose request errors.
- **Options considered:** Show an `Error.message`, or use the same generic message for all failures. Criteria: user readability and avoiding technical details. Reading: `docs/TASK.md` → Feature 3.
- **Decision & justification:** Declined — chose to show `error.message` for `Error` values but gave no reason. Justification still owed.
- **Concepts explained:** An `Error` value has a `message`; other thrown values need a safe fallback.
- **TODO:** Check that network errors remain clear to the user; justification for this choice is still owed.

## 2026-12-14 — Completing weather fetch hook

- **Did:** Completed `useWeather` loading, success, and error state updates; aborts the request when the query changes or the hook unmounts.
- **Options considered:** Followed the selected `AbortController` cleanup approach and selected `Error.message` handling with a fallback for non-`Error` values.
- **Decision & justification:** Declined — choices are recorded above; justifications are still owed.
- **Concepts explained:** The effect's cleanup aborts in-flight requests; extracting the async request helper also avoids TypeScript losing the non-null check across an async closure.
- **TODO:** Connect `useWeather` to `App`; choose a test strategy and add mocked behavior tests. Confirm that network errors are user-readable.

## 2026-12-14 — Session 3

**Done:**

- Added `api/weather.ts` (geocoding + forecast requests to Open-Meteo)
- Added `useWeather` hook: loading / success / error states, AbortController cleanup
- Added `WeatherCard` and connected everything in App

**Learned:**

**Learned:**

- Why the effect function can't be async: an effect must return nothing or a cleanup function, but an async function always returns a Promise; so I created a separate async function `load()` inside the effect and called it
- What AbortController does in the cleanup: when the query changes or the component unmounts, `controller.abort()` cancels the old request, so an old response can't overwrite the new result and state isn't updated after unmount
- How I debugged a white screen: I opened the browser console, saw "does not provide an export named 'WeatherCard'", found that `WeatherCard.tsx` was empty, added the code and saved it

**2026-12-14 — Note:** `CHANGELOG.md` was edited directly by the student (not through the AI-maintained record).

## 2026-12-14 — Loading status markup

- **Did:** Replaced the paragraph with `role="status"` by the semantic `<output>` element.
- **Options considered:** Use `<output>` as Oxlint suggests, or retain `<p role="status">`; weighed semantic markup and lint compliance. Reading: Oxlint `prefer-tag-over-role` diagnostic.
- **Decision & justification:** Declined — chose `<output>` but gave no reason. Justification still owed.
- **Concepts explained:** `<output>` is a semantic HTML element that avoids the explicit `role="status"` flagged by lint.
- **TODO:** Justification for this choice is still owed.

## 2026-12-14 — Decision: useState vs useReducer for saved locations

**Options:** A) useState with a setter in each handler; B) useReducer with one pure reducer function
**My choice:** B — useReducer
**Why:** The saved list has 5 different updates (add, remove, refetch start, success and error). With a reducer all of them live in one pure function, so the update logic is in one place, easy to read, and I can test it without rendering components.
