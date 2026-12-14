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

## 2026-12-14 — Extracting weather result UI

- **Did:** Moved idle, loading, error, and success rendering into `WeatherResultSection`.
- **Options considered:** Extract the result UI, extract saved-location logic into a custom hook, or leave the non-blocking warning. Criteria: cohesion, reuse/testability, and avoiding unnecessary props or abstractions. Reading: `docs/TASK.md` → Technical Requirements; `docs/hooks.md` → Custom Hooks.
- **Decision & justification:** Declined — chose to extract the result UI but gave no reason. Justification still owed.
- **Concepts explained:** A focused component can keep rendering states separate from the parent’s state-update handlers.
- **TODO:** Re-run lint to see whether this extraction alone clears `max-lines-per-function`.

## 2026-12-14 — Result component lint check

- **Did:** Formatted the extracted component and reran lint; `App` still triggers `max-lines-per-function` (67 lines).
- **Options considered:** Further extract cohesive stateful saved-location logic, or leave the non-blocking warning. Criteria: cohesion, testability, minimal abstraction, and whether a clean lint result is required now.
- **Decision & justification:** Unresolved — next refactoring choice has not been made.
- **Concepts explained:** Extracting JSX alone does not necessarily shorten a function when the parent still owns substantial state-update logic.
- **TODO:** Choose whether to extract saved-location logic or accept the warning for now.

## 2026-12-14 — Saved-location hook boundary

- **Did:** Chose to extract saved-location state and actions into a custom hook.
- **Options considered:** Move reducer/derived state/actions to a hook, extract only location creation into a pure helper, or accept the warning. Criteria: cohesion, testability/reuse, and avoiding needless abstraction. Reading: `docs/hooks.md` → Custom Hooks; `docs/TASK.md` → Feature 4.
- **Decision & justification:** Declined — chose a custom hook but gave no reason. Justification still owed.
- **Concepts explained:** Custom hooks can encapsulate stateful logic while returning values and actions to a component.
- **TODO:** Implement the hook; justification for this choice is still owed.

## 2026-12-14 — Implementing saved-location hook

- **Did:** Moved saved-location reducer state, duplicate detection, save, and remove behavior from `App` into `useSavedLocations`.
- **Options considered:** Followed the selected custom-hook boundary; retained the existing reducer and saved-location behavior.
- **Decision & justification:** Declined — chose the custom hook but gave no reason. Justification still owed.
- **Concepts explained:** The hook now owns the saved-list state while `App` receives the list, derived saved status, and actions.
- **TODO:** Verify lint, tests, formatting, and build; add focused hook behavior tests after choosing the testing strategy.

## 2026-12-14 — Passing reducer dispatch to saved locations

- **Did:** Changed `SavedLocations` to accept the typed reducer `dispatch`; `App` now passes it through to each saved-location item for remove and refetch actions.
- **Options considered:** Pass `dispatch` through the component tree, or keep it private in the hook and expose specific callbacks. Criteria: component coupling to reducer actions, testability, and future refetch behavior. Reading: `docs/hooks.md` → Custom Hooks; `docs/TASK.md` → Feature 4.
- **Decision & justification:** Declined — chose to pass `dispatch` but gave no reason. Justification still owed.
- **Concepts explained:** A typed `Dispatch<LocationsAction>` lets child components issue only actions allowed by the reducer's union type.
- **TODO:** Verify checks; justification for this choice is still owed.

## 2026-12-14 — Dispatch prop verification

- **Did:** Verified the dispatch prop changes and formatted `SavedLocationItem`.
- **Options considered:** No behavior changed during formatting.
- **Decision & justification:** The earlier dispatch choice remains recorded; justification is still owed.
- **Concepts explained:** The `SavedLocationItem` line-count warning is independent of the dispatch prop update and does not fail Oxlint.
- **TODO:** Consider the `SavedLocationItem` max-lines warning separately; choose testing strategy before adding hook/component behavior tests.

## 2026-12-14 — Decision: useState vs useReducer for saved locations

**Options:** A) useState with a setter in each handler; B) useReducer with one pure reducer function
**My choice:** B — useReducer
**Why:** The saved list has 5 different updates (add, remove, refetch start, success and error). With a reducer all of them live in one pure function, so the update logic is in one place, easy to read, and I can test it without rendering components.

## 2026-12-14 — Session 4

**Done:**

- Added `locationsReducer` (added, removed, refetch_started/succeeded/failed)
- Added `SavedLocations` and `SavedLocationItem` with Remove button
- Added Save button to `WeatherCard`; the same city with the same units can't be saved twice

**Notes:**

- `weather.tempC` stores the temperature in the location's own units (°F for imperial), because the field name is fixed by the task; the UI shows the correct symbol from `location.units`

**Learned:**

- Why `key` is needed in lists: React uses it to know which item was added or removed; I use `id`, not the array index
- Why `crypto.randomUUID()` and `Date.now()` are called in App, not in the reducer: the reducer must stay pure

**2026-12-14 — Note:** The Session 4 summary and `useReducer` decision entry were added directly by the student.

## 2026-12-14 — Per-item refetch effect

- **Did:** Student committed per-item refetch (`abcea53`): `SavedLocationItem` runs an effect while `status === 'loading'`, fetches with an `AbortController`, dispatches `refetch_succeeded` / `refetch_failed`, and aborts in cleanup. Oxlint passes with one warning: `SavedLocationItem` is 66 lines (`max-lines-per-function`, limit 50).
- **Options considered:** For the warning: move the refetch effect into a custom hook; move the async fetch-and-dispatch into a plain helper outside the component; extract part of the markup into a small subcomponent; or accept the warning for now. Criteria: cohesion, whether it overlaps with `useWeather`, testability, and avoiding needless abstraction. Reading: `docs/hooks.md` → Custom Hooks and Basic Hooks (`useEffect`).
- **Decision & justification:** Unresolved (not student's call yet) — the refactoring choice is open, and the reason for starting the refetch from a status-driven effect has not been asked yet.
- **Concepts explained:** A lint warning does not block the commit; only errors do.
- **TODO:** Student picks how to handle the warning and gives a one-line reason; student explains why the `catch` checks `controller.signal.aborted`.

## 2026-12-14 — SavedLocationItem line-count warning

- **Did:** Student chose option C for the `max-lines-per-function` warning. Checked the scope first: moving only the status and temperature markup (about 7 lines) into a subcomponent leaves `SavedLocationItem` at roughly 60 lines, so the warning stays. No code changed yet.
- **Options considered:** A) custom hook for the refetch effect; B) plain helper function for the async fetch-and-dispatch; C) subcomponent for part of the markup; D) accept the warning. Criteria: cohesion, overlap with `useWeather`, testability, size of the change. Reading: `docs/hooks.md` → Custom Hooks, Basic Hooks (`useEffect`).
- **Decision & justification:** Declined by student — chose C (status + temperature subcomponent) but gave no reason. Justification still owed.
- **Concepts explained:** The line count covers the whole function body (effect + markup), so the extracted piece has to be big enough to cut about 16 lines.
- **TODO:** Student confirms the scope of C (as chosen, which keeps the warning, or a larger part of the markup) and gives a one-line reason.

**2026-12-14 — Note:** The Per-item refetch effect and SavedLocationItem warning entries above were added directly by the student.

## 2026-12-14 — Extracting saved-location status markup

- **Did:** Extracted the loading, error, and cached-weather display into `SavedLocationStatus`.
- **Options considered:** Extract all item UI, move the refetch effect to a custom hook, or extract only status and temperature. Criteria: cohesion, testability, and reducing the component to the lint limit. Reading: `docs/hooks.md` → Custom Hooks / Basic Hooks (`useEffect`); `docs/TASK.md` → Feature 4.
- **Decision & justification:** Declined by student — chose status/temperature-only extraction but gave no reason. Justification still owed.
- **Concepts explained:** Extracting a small JSX fragment clarifies rendering responsibilities but may not reduce the parent function enough to meet a line limit.
- **TODO:** The selected narrow extraction is expected to leave the `max-lines-per-function` warning; choose whether to extract a larger unit if eliminating the warning remains the goal.

## 2026-12-14 — Extracting saved-location item UI

- **Did:** Moved the saved-location name, status/weather display, and refetch/remove controls into `SavedLocationItemView`, leaving `SavedLocationItem` to manage its effect and delegate rendering.
- **Options considered:** Extract the remaining UI, move the refetch effect into a custom hook, or keep the warning. Criteria: cohesion, testability, and reducing the parent below 50 lines. Reading: `docs/hooks.md` → Custom Hooks / Basic Hooks (`useEffect`).
- **Decision & justification:** Declined by student — chose the remaining-UI subcomponent but gave no reason. Justification still owed.
- **Concepts explained:** Separating presentation from an effect-owning component can reduce its size while keeping data/actions typed.
- **TODO:** Verify that Oxlint warning is gone; justification for this choice is still owed.

## 2026-12-14 — Persisting saved locations

- **Did:** Moved saved-location reducer ownership into `App`; initialize it from `useLocalStorage` and write reducer updates back through an effect.
- **Options considered:** Keep reducer and persistence in `App` as requested, or keep both inside `useSavedLocations`. Criteria: single source of truth and ownership boundary. Reading: `docs/hooks.md` → Custom Hooks; `docs/TASK.md` → Features 4–5.
- **Decision & justification:** Declined — chose reducer and persistence in `App` but gave no reason. Justification still owed.
- **Concepts explained:** The reducer takes the initially loaded array; the effect mirrors subsequent reducer state into the reusable storage hook.
- **TODO:** Add persistence tests after choosing the testing strategy; `App` still has a non-blocking `max-lines-per-function` warning (71 lines).

## 2026-12-14 — Verifying saved-location persistence wiring

- **Did:** Verified the App integration, formatted `useLocalStorage`, and ran tests, lint, formatting, and build.
- **Options considered:** No additional implementation choice; validations show persistence wiring compiles and existing tests pass.
- **Decision & justification:** The prior decision to keep reducer and persistence in `App` remains recorded; justification is still owed.
- **Concepts explained:** The storage hook initializes reducer state once; the effect mirrors each updated reducer list back to the hook.
- **TODO:** Decide whether to extract presentation from `App` to clear the 71-line warning; add persistence behavior tests.

## 2026-12-14 — Extracting dashboard presentation

- **Did:** Moved dashboard layout and child-section composition into `WeatherDashboardView`; `App` retains query, reducer, and persistence state.
- **Options considered:** Extract presentation while keeping `App` as state owner, move logic to the custom hook, or accept the non-blocking warning. Criteria: state ownership, lint, and prop complexity. Reading: `docs/TASK.md` → Technical Requirements; `docs/hooks.md` → Custom Hooks.
- **Decision & justification:** Declined — chose the presentational component but gave no reason. Justification still owed.
- **Concepts explained:** A presentational view receives data and callbacks as props while state ownership can remain in its parent.
- **TODO:** UI extraction reduced `App` from 71 to 59 lines, but did not clear the 50-line warning; choose the next step. Justification for this choice is still owed.

## 2026-12-14 — Extracting saved-location construction

- **Did:** Moved construction of the `SavedLocation` object into `createSavedLocation`; `App` continues to generate its ID/timestamp and dispatch the add action.
- **Options considered:** Extract a focused data-construction helper while retaining state in `App`, move saved-location coordination to a custom hook, or accept the warning. Criteria: state ownership, lint, and keeping the helper predictable. Reading: `docs/hooks.md` → Custom Hooks; `docs/TASK.md` → Feature 4.
- **Decision & justification:** Declined — chose the helper but gave no reason. Justification still owed.
- **Concepts explained:** Passing ID and fetch time into the helper keeps nondeterministic values outside the object-construction logic.
- **TODO:** Justification for the helper extraction is still owed.

## 2026-12-14 — Verifying App lint cleanup

- **Did:** Verified `App` after the helper extraction.
- **Options considered:** No further implementation choice.
- **Decision & justification:** Prior helper choice remains recorded; justification is still owed.
- **Concepts explained:** The refactor reduced `App` below the Oxlint function-length limit without changing reducer or storage ownership.
- **TODO:** None for the lint warning; add persistence behavior tests after choosing the testing strategy.
- Added Refetch for each saved location: the button dispatches `refetch_started`, and a `useEffect` in `SavedLocationItem` fetches fresh weather when status is `loading`
- Cleanup with AbortController: if a location is removed during a refetch, the request is cancelled and no state update happens
- Refetch button is disabled while loading, so there are no duplicate requests

## 2026-12-14 — Session 5

**Done:**

- Added a reusable generic `useLocalStorage<T>` hook (works like useState, but saves to localStorage)
- Saved locations now survive page reloads: the reducer starts from stored data, and every change is saved through the hook

**Learned:**

- localStorage stores only strings, so I use `JSON.stringify` to save and `JSON.parse` to read
- Lazy initial state `useState(() => ...)` reads localStorage only once, on the first render
- `try/catch` keeps the app working if stored data is broken or localStorage is not available
- Generic `<T>` makes the hook reusable for any type of data
