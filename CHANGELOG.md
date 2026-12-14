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

## 2026-12-14 — Error Boundary placement

- **Did:** Chose the Error Boundary placement for Feature 7.
- **Options considered:** Wrap the entire dashboard, or only its main content. Criteria: which UI gets replaced by the fallback, what remains available, and recovery behavior. Reading: `docs/README.md` → Error Boundary.
- **Decision & justification:** Declined — chose to wrap the entire dashboard but gave no reason. Justification still owed.
- **Concepts explained:** The boundary catches render errors in its descendant subtree; its placement determines which subtree is replaced.
- **TODO:** Decide fallback and recovery behavior, logging, and the test trigger before implementation.

## 2026-12-14 — Error Boundary fallback decision

- **Did:** Presented fallback/recovery options for the Error Boundary.
- **Options considered:** Concise user-facing message with a retry action, or error details with a full-page reload. Criteria: user clarity, disclosure of technical details, and recovery behavior. Reading: `docs/README.md` → Error Boundary.
- **Decision & justification:** Declined by student — after the options were presented, requested that all remaining features be implemented at once. Later chose a concise message with retry but gave no reason. Justification still owed.
- **Concepts explained:** None in this step.
- **TODO:** Choose logging and test-trigger behavior before implementing Feature 7.

## 2026-12-14 — Error Boundary fallback choice

- **Did:** Chose a concise user-facing fallback with a retry action.
- **Options considered:** Concise message and retry, or error details and full-page reload. Criteria: clarity, exposing internal details, and recovery behavior. Reading: `docs/README.md` → Error Boundary.
- **Decision & justification:** Declined — chose concise message plus retry but gave no reason. Justification still owed.
- **Concepts explained:** An Error Boundary fallback replaces its failed descendant subtree; retry must clear the boundary's error state to attempt rendering again.
- **TODO:** Decide logging and the test trigger before implementation.

## 2026-12-14 — Error Boundary logging and trigger

- **Did:** Presented options for diagnostic logging and the test-trigger interaction.
- **Options considered:** Log the error with component stack or only a short message; trigger a render-time child error from a dashboard button or a separate test mode. Criteria: diagnostic value, user-facing clarity, and ensuring the boundary catches a render error. Reading: `docs/README.md` → Error Boundary.
- **Decision & justification:** Declined by student — chose a short-message log and a separate test mode but gave no reasons. Justification still owed.
- **Concepts explained:** An Error Boundary catches render-time errors in descendants, not errors thrown directly by an event handler.
- **TODO:** Implement Feature 7; justifications for logging and trigger choices are still owed.

## 2026-12-14 — Error Boundary implementation

- **Did:** Added an Error Boundary around the dashboard with a concise fallback, retry action, short-message console logging, and a separate test section that mounts a child which throws during render.
- **Options considered:** Whole-dashboard boundary; concise retry fallback; short-message logging; separate test mode. Criteria and reading are recorded in the preceding decision entries.
- **Decision & justification:** Declined — the student selected these options but gave no reasons. Justifications still owed.
- **Concepts explained:** The boundary catches descendant render failures; the test component throws during render after its own button changes state; retry remounts the dashboard subtree.
- **TODO:** Add focused Error Boundary tests after choosing the testing strategy; justifications for the selected design remain owed.

## 2026-12-14 — Verifying Error Boundary

- **Did:** Fixed the test child return type and verified the Error Boundary changes.
- **Options considered:** No additional implementation choice.
- **Decision & justification:** Previous Error Boundary choices remain recorded; their justifications are still owed.
- **Concepts explained:** Annotating the throwing child as `never` makes its render-time failure explicit to TypeScript.
- **TODO:** Choose the test strategy and add Error Boundary behavior tests.

## 2026-12-14 — Testing strategy

- **Did:** Chose a layered test strategy for Feature 8.
- **Options considered:** Layered tests for reducer, hook, user-visible components, and Error Boundary; or primarily App integration tests plus isolated reducer/hook tests. Criteria: requirement coverage, user-visible behavior, network mocking, and coverage thresholds. Reading: `docs/README.md` → Vitest / React Testing Library; `docs/TASK.md` → Feature 8.
- **Decision & justification:** Declined — chose the layered strategy but gave no reason. Justification still owed.
- **Concepts explained:** Pure logic can be tested without rendering; component tests should focus on user-visible behavior and mock external requests.
- **TODO:** Outline behavior cases for the chosen UI test slice before writing tests.

## 2026-12-14 — First test slice

- **Did:** Chose UI tests with mocked API calls as the first test slice.
- **Options considered:** Start with reducer, `useLocalStorage`, UI with API mocks, or Error Boundary. Criteria: dependencies, isolation, and user-visible outcomes. Reading: `docs/TASK.md` → Features 4–8; `docs/README.md` → Vitest / RTL.
- **Decision & justification:** Declined — chose UI with API mocks but gave no reason or behavior cases. Justification and test plan still owed.
- **Concepts explained:** A behavior test needs a user action and an observable outcome, rather than a check of internal component state.
- **TODO:** Select a concrete UI behavior and expected user-visible result before writing the test.

## 2026-12-14 — UI test scenario

- **Did:** Chose an unsuccessful city search that displays a readable alert as the first UI scenario.
- **Options considered:** Successful search and displayed weather, failed search and visible alert, or saved-location refetch. Criteria: user importance and the API behavior the mock must represent. Reading: `docs/TASK.md` → Features 3, 4, 8; `docs/README.md` → RTL.
- **Decision & justification:** Declined — chose the failed-search alert scenario and asked the assistant to supply the reason. Justification still owed.
- **Concepts explained:** The observable outcome is the error alert after submitting a search whose mocked request fails.
- **TODO:** Choose the network-mocking approach and provide a one-line reason for this scenario.

## 2026-12-14 — Network mocking choice

- **Did:** Chose Vitest's `fetch` mock for the failed-search UI test.
- **Options considered:** Mock `fetch` with Vitest, or intercept HTTP with MSW handlers. Criteria: setup/cleanup, network realism, reuse across tests. Reading: `docs/TASK.md` → Feature 8; `docs/README.md` → Vitest.
- **Decision & justification:** Declined — chose the Vitest `fetch` mock but gave no reason. Justification still owed.
- **Concepts explained:** A controlled `fetch` mock prevents external requests and allows the test to trigger a known API failure.
- **TODO:** Justifications for the scenario and mock choice remain owed.

## 2026-12-14 — Failed-search alert test

- **Did:** Added an RTL test that enters a city, submits the search, mocks a 503 geocoding response, and verifies the user-visible alert.
- **Options considered:** Followed the selected failed-search scenario and Vitest `fetch` mock; no other design choice in this step.
- **Decision & justification:** Previous choices remain recorded; their justifications are still owed.
- **Concepts explained:** `findByRole` waits for the asynchronous alert, while the fetch mock prevents real network calls.
- **TODO:** Add the remaining focused tests and meet the coverage thresholds.

## 2026-12-14 — Measuring test coverage

- **Did:** Ran `pnpm coverage` after the first UI behavior test.
- **Options considered:** No implementation choice.
- **Decision & justification:** Coverage is not yet at the assignment threshold.
- **Concepts explained:** Current coverage is 47.93% statements, 20.89% branches, 47.5% functions, and 48.33% lines; all required metrics are below threshold.
- **TODO:** Continue adding tests for uncovered reducer, hook, component, and boundary behavior, then rerun coverage.

## 2026-12-14 — useLocalStorage test slice

- **Did:** Chose `useLocalStorage` as the next testing target.
- **Options considered:** Reducer transitions, `useLocalStorage`, successful search, or Error Boundary. Criteria: uncovered code, requirement importance, and isolation. Reading: `docs/TASK.md` → Features 4–8; `docs/README.md` → Vitest/RTL.
- **Decision & justification:** Declined — chose `useLocalStorage` but did not name behavior cases or give a reason. Test plan and justification still owed.
- **Concepts explained:** A custom-hook test should observe its returned value and effects through a rendered consumer/hook harness.
- **TODO:** Choose the exact persistence behavior to test before writing test code.

## 2026-12-14 — useLocalStorage persistence behavior

- **Did:** Chose to test that a setter persists a value and a new mount restores it.
- **Options considered:** Restore pre-existing JSON, persist and restore across remount, or use the initial value for a missing key. Criteria: persistence across reloads and user-relevant behavior. Reading: `docs/TASK.md` → Feature 5; `docs/hooks.md` → Custom Hooks.
- **Decision & justification:** Declined — chose setter persistence and remount restoration but gave no reason. Justification still owed.
- **Concepts explained:** Remounting creates a fresh hook lifetime while `localStorage` remains the persistence layer.
- **TODO:** Verify the test; add remaining behavior coverage.

## 2026-12-14 — Implementing useLocalStorage persistence test

- **Did:** Added a test that sets a value, unmounts the hook, remounts it, and checks that the value is restored.
- **Options considered:** Followed the selected persistence behavior; no new choice.
- **Decision & justification:** The test scenario is recorded above; its rationale is still owed.
- **Concepts explained:** The test observes the returned value rather than inspecting hook internals.
- **TODO:** Run the targeted test and checks.

## 2026-12-14 — Verifying persistence test

- **Did:** Verified the `App` and `useLocalStorage` test files: 3 tests pass; lint, format, and build also pass.
- **Options considered:** No additional implementation choice.
- **Decision & justification:** The selected test scenario remains recorded; rationale is still owed.
- **Concepts explained:** The persistence test covers a fresh mount after a setter update, while the App test covers a visible failed-search alert.
- **TODO:** Continue with the remaining test layers and rerun full coverage.

## 2026-12-14 — Successful-search test slice

- **Did:** Chose a successful App search as the next UI test target.
- **Options considered:** Reducer transitions, Error Boundary, successful search, or save/remove UI. Criteria: visible behavior, isolation, and coverage. Reading: `docs/TASK.md` → Features 4, 7, 8; `docs/README.md` → Vitest/RTL.
- **Decision & justification:** Declined — chose successful search but did not specify result assertions or give a reason. Test plan and justification still owed.
- **Concepts explained:** A successful search requires mocked responses from geocoding and forecast APIs before the resulting weather is displayed.
- **TODO:** Verify the selected successful-search test.

## 2026-12-14 — Metric search test behavior

- **Did:** Chose a successful metric search with °C display as the first success-path test.
- **Options considered:** Verify metric search and °C, or imperial selection and °F. Criteria: unit selection and visible result. Reading: `docs/TASK.md` → Features 2–3, 8.
- **Decision & justification:** Declined — chose metric/°C but gave no reason. Justification still owed.
- **Concepts explained:** The test can check both the displayed temperature and the units sent to the weather API.
- **TODO:** The test is implemented and verified; justification still owed.

## 2026-12-14 — Successful metric search test

- **Did:** Added a test with mocked geocoding and forecast responses; verifies the city, °C temperature, and Celsius unit in the forecast request.
- **Options considered:** Followed the selected metric/°C scenario.
- **Decision & justification:** The scenario is recorded above; its rationale is still owed.
- **Concepts explained:** The test verifies both the user-visible result and the selected unit's API parameter without real network access.
- **TODO:** Continue adding tests for uncovered behavior.

## 2026-12-14 — Updated coverage measurement

- **Did:** Reran `pnpm coverage` after adding the persistence and successful-search tests.
- **Options considered:** No implementation choice.
- **Decision & justification:** Coverage remains below task thresholds.
- **Concepts explained:** Current coverage is 60.33% statements, 34.32% branches, 52.5% functions, and 60.83% lines; statements, branches, and lines remain below target.
- **TODO:** Cover the reducer, saved-location UI, and Error Boundary, then rerun coverage.

## 2026-12-14 — Saved-location UI test slice

- **Did:** Chose saved-location UI as the next testing target.
- **Options considered:** Reducer transitions, saved-location UI, Error Boundary, or imperial search. Criteria: uncovered branches and requirement behavior. Reading: `docs/TASK.md` → Features 4, 7, 8; `docs/README.md` → RTL.
- **Decision & justification:** Declined — chose saved-location UI but gave no specific behavior or reason. Test plan and justification still owed.
- **Concepts explained:** UI tests should assert a visible result after a user action.
- **TODO:** Verify the selected refetch behavior test.

## 2026-12-14 — Saved-location refetch test behavior

- **Did:** Chose to verify the updated temperature after refetching a saved city.
- **Options considered:** Verify removal, successful refetch, or failed refetch. Criteria: F4 behavior, user-visible result, and whether an API mock is needed. Reading: `docs/TASK.md` → Features 4 and 8.
- **Decision & justification:** Declined — chose successful refetch but gave no reason. Justification still owed.
- **Concepts explained:** The saved location is seeded before render, then the user action initiates the mocked forecast request and updates the visible temperature.
- **TODO:** Test is implemented and verified; justification still owed.

## 2026-12-14 — Saved-location refetch test

- **Did:** Added an RTL test with a stored Kyiv location and mocked forecast response; verifies the updated temperature appears after clicking Refetch.
- **Options considered:** Followed the selected successful-refetch scenario.
- **Decision & justification:** The scenario is recorded above; its rationale is still owed.
- **Concepts explained:** The test drives the visible Refetch button and checks the updated UI rather than reducer internals.
- **TODO:** Continue with reducer and Error Boundary tests.

## 2026-12-14 — Coverage after refetch test

- **Did:** Measured coverage after adding the saved-location interaction test.
- **Options considered:** No implementation choice.
- **Decision & justification:** Coverage is close but remains below the statement threshold.
- **Concepts explained:** Current coverage is 79.33% statements, 55.22% branches, 77.5% functions, and 80% lines; only statements currently miss the assignment threshold.
- **TODO:** Add remaining required reducer and Error Boundary tests and rerun coverage.

## 2026-12-14 — Next test slice decision

- **Did:** Presented reducer, Error Boundary, and saved-location removal test options.
- **Options considered:** Pure reducer transitions; Error Boundary fallback/retry/trigger; or visible Remove behavior. Criteria: task requirements, coverage, and user-visible behavior. Reading: `docs/TASK.md` → Features 4, 7, 8; `docs/README.md` → Vitest/RTL.
- **Decision & justification:** Declined by student — no next slice or expected result was selected.
- **Concepts explained:** Reducer tests can assert state transitions without rendering; UI tests instead assert effects visible after user actions.
- **TODO:** Select one next test slice and its expected result before adding more tests.

## 2026-12-14 — Revisiting owed justification: AbortController cleanup

- **Did:** Reviewed the earlier choice to abort requests in effect cleanup. Explained the concept again; no code changed.
- **Options considered:** `ignore` flag (the request runs to completion and its result is discarded) vs `AbortController` (the request is actually stopped and `fetch` rejects with `AbortError`). Leading question: in a quick search for three cities, how many requests run to completion under each approach?
- **Decision & justification:** Declined by student — asked for the coach's explanation to be logged as the justification. Justification still owed.
- **Concepts explained:** Both approaches stop a stale response from overwriting state. Only abort stops the network request itself. The `catch` checks `signal.aborted` because an abort comes through as an error.
- **TODO:** Student answers the leading question in one sentence; then continue with owed justifications 2–7.

## 2026-12-14 — AbortController justification supplied

- **Did:** Student supplied their own one-line reason for aborting stale weather requests.
- **Options considered:** Ignore stale responses after requests finish, or abort in-flight requests. Criteria: network work, stale results, and chained geocoding/forecast calls. Reading: `docs/hooks.md` → Basic Hooks (`useEffect`).
- **Decision & justification:** Student chose `AbortController`: “I chose `AbortController` because it actually stops stale requests instead of merely ignoring their results: during rapid searches, the network does not continue loading unnecessary data (in my case, up to 4 unnecessary requests out of 6), and if a search is canceled during geocoding, its weather request never starts.”
- **Concepts explained:** `ignore` prevents a stale response from updating state; `AbortController` cancels the request and can prevent the follow-up forecast call.
- **TODO:** Other selected choices still need the student's own justifications.

## 2026-12-14 — Layered testing strategy justification supplied

- **Did:** Student supplied their own reason for the layered testing strategy.
- **Options considered:** Layer tests by responsibility or rely more heavily on App integration tests. Criteria: coverage, behavior focus, and how easily failures can be localized. Reading: `docs/README.md` → Vitest/RTL; `docs/TASK.md` → Feature 8.
- **Decision & justification:** Student chose separate layers: “I test layers separately because when a hook test fails, I immediately know the problem is in persistence rather than the UI, whereas a failing App integration test alone does not tell me which part broke.”
- **Concepts explained:** Isolated tests can point to a smaller behavior surface; integration tests cover how pieces work together.
- **TODO:** Other selected choices still need the student's own justifications.

## 2026-12-14 — Error Boundary placement justification supplied

- **Did:** Student supplied their own reason for placing the boundary around the full dashboard.
- **Options considered:** Wrap the entire dashboard or only its main content. Criteria: which UI the fallback replaces, remaining UI availability, and recovery. Reading: `docs/README.md` → Error Boundary.
- **Decision & justification:** Student chose the whole dashboard: “I wrapped the entire dashboard because all parts share one state in App, and if one of them fails, it is safer to replace the whole interface with one clear fallback and retry button than to leave the search and heading beside potentially inconsistent data.”
- **Concepts explained:** Boundary placement defines which descendant subtree is removed and replaced after a render failure.
- **TODO:** Other selected choices still need the student's own justifications.

## 2026-12-14 — Error Boundary fallback justification supplied

- **Did:** Student supplied their own reason for the concise fallback and retry action.
- **Options considered:** Concise user-facing message with retry, or error details with full-page reload. Criteria: user clarity, disclosure of technical information, and recovery. Reading: `docs/README.md` → Error Boundary.
- **Decision & justification:** Student chose concise fallback/retry: “I chose a short fallback with retry because the user only needs to understand that an error occurred and have a simple way to continue; technical details are for me as the developer and are already logged to the console through `componentDidCatch`.”
- **Concepts explained:** The current `componentDidCatch` logs `error.message` only; it does not log the component stack.
- **TODO:** Justify the logging level and separate test mode in the student's own words.

## 2026-12-14 — Error Boundary test-trigger justification supplied

- **Did:** Student supplied their own reason for using a separate test mode and render-throwing child.
- **Options considered:** A dashboard trigger or a separate test mode. Criteria: demonstration visibility and avoiding interference with the weather workflow. Reading: `docs/TASK.md` → Feature 7.
- **Decision & justification:** Student chose a separate test mode: “I put the error trigger in a separate test mode so the mentor can easily find the button for demonstrating the Error Boundary, while an accidental click will not break the main search and save flow.”
- **Concepts explained:** Error Boundaries catch render errors in descendants, not errors directly thrown in event handlers.
- **TODO:** Justify the selected short-message logging level in the student's own words.

## 2026-12-14 — Error Boundary logging justification supplied

- **Did:** Student supplied their own reason for logging only the error message.
- **Options considered:** Log the short message or the full Error with component stack. Criteria: required logging, readability, and diagnostic detail. Reading: `docs/TASK.md` → Feature 7.
- **Decision & justification:** Student chose the short message: “Simplicity was the deciding factor for me: a short message satisfies the logging requirement and is immediately readable, but I understand that for real diagnostics it is better to log the full Error with the component stack, and that would be a possible improvement.”
- **Concepts explained:** The current implementation logs only `error.message`; a component stack would provide additional render-path context.
- **TODO:** Other selected choices still need the student's own justifications.

## 2026-12-14 — Vitest fetch-mock justification supplied

- **Did:** Student supplied their own reason for choosing a Vitest `fetch` mock over MSW.
- **Options considered:** Directly mock `fetch` with Vitest or intercept requests using MSW. Criteria: setup cost, control over responses, and network-boundary realism. Reading: `docs/TASK.md` → Feature 8; `docs/README.md` → Vitest.
- **Decision & justification:** Student chose Vitest mocks: “I chose a Vitest `fetch` mock instead of MSW because, for a small app with two API requests, simple setup without an additional library and direct control over each response (success, 404, network error) matter more to me than the more realistic network boundary MSW provides.”
- **Concepts explained:** Mocked `fetch` responses keep tests deterministic and prevent external network access; MSW operates at the request interception layer.
- **TODO:** Other selected choices still need the student's own justifications.

## 2026-12-14 — Weather error-message justification supplied

- **Did:** Student supplied their own reason for showing `Error.message` with a fallback for other thrown values.
- **Options considered:** Show an `Error.message` or a generic message for all failures. Criteria: user clarity and avoiding unhelpful technical details. Reading: `docs/TASK.md` → Feature 3.
- **Decision & justification:** Student chose `Error.message`: “I show `error.message` because I write these API messages in clear language, so the user sees a specific reason such as "city not found" and knows what to fix; for unknown values I keep a general fallback so I do not show anything confusing.”
- **Concepts explained:** Known API errors can provide a user-actionable message, while unexpected thrown values need a safe fallback.
- **TODO:** Other selected choices still need the student's own justifications.

## 2026-12-14 — Loading output justification supplied

- **Did:** Student supplied their own reason for choosing `<output>` for the loading indicator.
- **Options considered:** Native `<output>` or `<p role="status">`. Criteria: HTML/ARIA semantics and Oxlint's `prefer-tag-over-role` recommendation.
- **Decision & justification:** Student chose `<output>`: “I chose <output> mainly because Oxlint's prefer-tag-over-role rule recommends a native element over role="status", and <output> has an implicit status role, so screen readers still announce the loading message politely. However, I'm not fully sure about the semantics, since <output> is meant for the result of an action, while a loading message is more of a status update.”
- **Concepts explained:** `<output>` has an implicit status role; the student also noted that its result-oriented HTML meaning may not perfectly match a loading update.
- **TODO:** Resolve the semantic uncertainty if desired; other selected choices still need the student's own justifications.

## 2026-12-14 — Per-item refetch effect justification supplied

- **Did:** Student supplied their own reason for starting saved-location refetch from the loading status effect.
- **Options considered:** Start fetch in the click handler or let the status-driven effect own the request. Criteria: component lifecycle cleanup and duplicate requests. Reading: `docs/hooks.md` → Basic Hooks (`useEffect`); `docs/TASK.md` → Feature 6.
- **Decision & justification:** Student chose the status-driven effect: “I start the refetch from the `loading` status instead of the click handler because then the request is tied to the component's lifecycle: the effect's cleanup can abort it if the item is removed or unmounted, and the disabled button while `loading` prevents duplicate requests.”
- **Concepts explained:** An effect can associate request setup and cleanup with the per-item loading lifecycle.
- **TODO:** Other selected choices still need the student's own justifications.

## 2026-12-14 — App state-ownership justification supplied

- **Did:** Student supplied their own reason for keeping saved-list reducer state and coordination in `App`.
- **Options considered:** Keep coordination in `App` or move reducer ownership into `useSavedLocations`; `useLocalStorage` remains the storage I/O hook. Criteria: source-of-truth visibility and separation of reducer actions from browser storage. Reading: `docs/hooks.md` → Custom Hooks; `docs/TASK.md` → Features 4–5.
- **Decision & justification:** Student chose `App`: “I kept the reducer and the list coordination in App because it's the single place where the saved list is created, updated and shared with both WeatherCard and SavedLocations, so I can see the source of truth in one spot, while useLocalStorage only handles reading and writing browser storage and doesn't need to know anything about reducer actions.”
- **Concepts explained:** The component owns list state/actions; the storage hook persists a value without coupling to reducer action types.
- **TODO:** Other selected choices still need the student's own justifications.

## 2026-12-14 — Dispatch prop justification supplied

- **Did:** Student supplied their own reason for passing typed reducer dispatch to saved-location children.
- **Options considered:** Pass one typed `dispatch` or expose separate callbacks for each action. Criteria: action count, type safety, and component coupling. Reading: `docs/TASK.md` → Feature 4.
- **Decision & justification:** Student chose `dispatch`: “I pass the typed `dispatch` because each saved item uses several actions (`removed`, `refetch_started`, `refetch_succeeded`, `refetch_failed`), so one typed function is simpler than a separate callback for each, and TypeScript still checks every action, although I understand this couples the components to the reducer's action types, which separate `onRemove`/`onRefetch` callbacks would avoid.”
- **Concepts explained:** A union-typed action dispatch validates each action's payload while coupling callers to reducer action names.
- **TODO:** Other selected choices still need the student's own justifications.

## 2026-12-14 — Failed-search test justification supplied

- **Did:** Student supplied their own reason for testing the failed-search alert first.
- **Options considered:** Test a failed search or a successful search first. Criteria: user-facing error behavior, deterministic failures, and reliance on external API availability. Reading: `docs/TASK.md` → Features 3 and 8; `docs/README.md` → RTL.
- **Decision & justification:** Student chose the failed search: “I started with the failed search because error handling is the easiest part to break unnoticed: the user must see a clear alert instead of a blank or stuck screen, and with a mocked `fetch` I can make the "city not found" response happen every time, so the test is deterministic without relying on a real API that rarely fails on demand.”
- **Concepts explained:** A mocked failure makes asynchronous error UI testable without depending on external network state.
- **TODO:** Other selected choices still need the student's own justifications.

## 2026-12-14 — Weather result component justification supplied

- **Did:** Student supplied their reason for extracting the weather result display.
- **Options considered:** Extract the result UI, extract saved-location logic into a custom hook, or leave the non-blocking warning. Criteria: cohesion, reuse/testability, and avoiding unnecessary props or abstractions.
- **Decision & justification:** Student chose `WeatherResultSection`: “I moved the weather result display into `WeatherResultSection` so that `App` only decides which state we are in, while one small component handles showing idle, loading, error and success, which makes both files shorter and easier to read.”
- **Concepts explained:** A focused component can keep rendering states separate from the parent's state-update handlers.
- **TODO:** None for this decision.

## 2026-12-14 — Saved-location view justification supplied

- **Did:** Student supplied their reason for extracting `SavedLocationItemView`.
- **Options considered:** Extract the remaining UI, move the refetch effect into a custom hook, or keep the warning. Criteria: cohesion, testability, and reducing the parent below 50 lines.
- **Decision & justification:** Student chose `SavedLocationItemView`: “I split `SavedLocationItemView` from the item logic so the view only receives data and click handlers and renders markup, while the refetch effect stays separate, which makes the UI simple to read and test without network or effects.”
- **Concepts explained:** Separating presentation from an effect-owning component can reduce its size while keeping data/actions typed.
- **TODO:** None for this decision.

## 2026-12-14 — Dashboard presentation justification supplied

- **Did:** Student supplied their reason for extracting the dashboard layout.
- **Options considered:** Extract presentation while keeping `App` as state owner, move logic to the custom hook, or accept the non-blocking warning. Criteria: state ownership, lint, and prop complexity.
- **Decision & justification:** Student chose `WeatherDashboardView`: “I moved the dashboard markup into `WeatherDashboardView` so that `App` keeps only state and logic and the layout lives in one presentational component, which keeps responsibilities separate and `App` easier to follow.”
- **Concepts explained:** A presentational view receives data and callbacks as props while state ownership can remain in its parent.
- **TODO:** None for this decision.

## 2026-12-14 — Saved-location helper justification supplied

- **Did:** Student supplied their reason for extracting `createSavedLocation`.
- **Options considered:** Extract a focused data-construction helper while retaining state in `App`, move saved-location coordination to a custom hook, or accept the warning. Criteria: state ownership, lint, and keeping the helper predictable.
- **Decision & justification:** Student chose `createSavedLocation`: “I made a separate `createSavedLocation` helper because building a saved location from the search result is pure data logic, so keeping it out of the component makes the save handler shorter and lets me test it without rendering anything.”
- **Concepts explained:** Passing ID and fetch time into the helper keeps nondeterministic values outside the object-construction logic.
- **TODO:** None for this decision.

## 2026-12-14 — Persistence test justification supplied

- **Did:** Student supplied their reason for testing `useLocalStorage` by writing a value and restoring it after remount.
- **Options considered:** Choose reducer transitions, `useLocalStorage`, successful search, or Error Boundary as a test target; for the hook, restore existing data, persist and restore across remount, or use the initial value for a missing key. Criteria: requirement importance, isolation, and persistence across reloads.
- **Decision & justification:** Student chose the `useLocalStorage` write/remount test: “I tested `useLocalStorage` with "write, then mount again" because that is exactly what the user experiences after a page reload, so it proves the data really survives instead of only checking that state changed in memory.”
- **Concepts explained:** Remounting creates a fresh hook lifetime while `localStorage` remains the persistence layer.
- **TODO:** None for this decision.

## 2026-12-14 — Metric search test justification supplied

- **Did:** Student supplied their reason for using metric/°C in the first successful-search test.
- **Options considered:** Verify metric search and °C, or imperial selection and °F. Criteria: unit selection and visible result.
- **Decision & justification:** Student chose metric/°C first: “I checked metric/°C in the first successful search because it is the default units option, so it covers the most common path a user takes without extra steps, and imperial can be added as a separate case later.”
- **Concepts explained:** The test can check both the displayed temperature and the units sent to the weather API.
- **TODO:** None for this decision.

## 2026-12-14 — Saved-location refetch test justification supplied

- **Did:** Student supplied their reason for testing successful refetch behavior.
- **Options considered:** Verify removal, successful refetch, or failed refetch. Criteria: F4 behavior, user-visible result, and whether an API mock is needed.
- **Decision & justification:** Student chose successful refetch: “I chose a successful refetch for the saved-location test because it checks the full cycle the feature is built for, from button click through `loading` to the updated temperature, which shows the reducer, effect and UI work together correctly.”
- **Concepts explained:** The saved location is seeded before render, then the user action initiates the mocked forecast request and updates the visible temperature.
- **TODO:** None for this decision.

**2026-12-14 — Note:** Student asked the coach to design and write all of the app's HTML/CSS styling at once. Declined; continued with the styling-approach decision.

## 2026-12-14 — App layout

- **Did:** Student chose the dashboard layout. No CSS written yet; the app currently has no stylesheet.
- **Options considered:** Single column; two columns (search + result | saved list); search + result on top with saved locations as a wrapping card grid below. Criteria: how saved locations scale as the list grows, use of wide screens, behaviour on narrow screens.
- **Decision & justification:** Student chose the card grid: “сітка, бо так красивіше” (a grid looks nicer).
- **Concepts explained:** In Vite, CSS is connected by importing the file from a TS module (`import './x.css'`), not with a `<link>` in `index.html`.
- **TODO:** Student picks a CSS organization (one global file / per-component files / CSS Modules) with a reason; then styles one block at a time.

## 2026-12-14 — CSS organization

- **Did:** Created an empty `src/index.css` and imported it in `src/main.tsx`. No styles written yet.
- **Options considered:** A) one global `src/index.css` imported in `main.tsx`; B) a separate `.css` file next to each component; C) CSS Modules (`*.module.css`). Criteria: class-name collisions (e.g. `.card` in two components), where a component's styles are easy to find, number of files to maintain. Reading: Vite docs → Features → CSS / CSS Modules.
- **Decision & justification:** Declined by student — chose A (one global file) but gave no reason. Justification still owed.
- **Concepts explained:** An imported CSS file applies globally, so class names must be unique across the whole app.
- **TODO:** Student styles the saved-locations list as a card grid (first block); justification for A still owed.

## 2026-12-14 — Worked example: saved-locations card grid

- **Did:** Coach wrote one small worked example after the student said they had nothing written and asked for all of the styling ("напиши усе"). Added `saved-list` and `saved-card` classes and their rules in `src/index.css`. The rest of the styling was declined, so the student styles the other blocks by analogy.
- **Options considered:** Follows the logged layout (card grid) and CSS organization (one global file) decisions.
- **Decision & justification:** Declined by student — asked for the whole design to be written. Only this one block was provided as an example.
- **Concepts explained:** `repeat(auto-fill, minmax(200px, 1fr))` makes as many columns as fit, each at least 200px wide. `list-style/margin/padding: 0` removes the browser's default list styling. `flex-direction: column` stacks the card content vertically.
- **TODO:** Student styles the next block themselves (search form, then result card); justification for the CSS organization choice still owed.

## 2026-12-14 — Reducer unit tests

- **Did:** Created `src/state/locationsReducer.test.ts` from code the student supplied: 7 tests covering `added`, `removed`, `refetch_started` (clears the old error), `refetch_succeeded`, `refetch_failed`, no mutation of the original state, and an unknown action. Tests 12/12 pass; statement coverage went from 79.33% to 84.29%, so `pnpm coverage` passes again. The reducer is at 100% statements.
- **Options considered:** A) reducer unit tests; B) Error Boundary fallback test; C) failed refetch in `SavedLocationItem`. Criteria: what the task requires explicitly, uncovered lines in the coverage report, and what is easiest to test in isolation. Reading: `docs/README.md` → Vitest / RTL.
- **Decision & justification:** Declined by student — chose A (by supplying the reducer tests) but gave no reason. Justification still owed.
- **Concepts explained:** A pure reducer can be tested by calling it directly with a state and an action, with no rendering.
- **TODO:** Student explains why `toBe` (same reference) is used for the unchanged city and for the unknown action, but `toEqual` for lists; Error Boundary fallback test still missing.

## 2026-12-14 — Reducer test lint warnings

- **Did:** Commit `6d949dc` raised 4 Oxlint warnings in `locationsReducer.test.ts`. Coach moved the three inline comments onto their own lines (`no-inline-comments`, a mechanical fix with no design choice). One warning remains: the `describe` callback is 69 lines (`max-lines-per-function`, limit 50). Tests 12/12.
- **Options considered:** For the remaining warning: split into several `describe` blocks (e.g. list changes vs refetch lifecycle vs purity); relax the rule for `*.test.ts` files in `.oxlintrc.json`; accept the warning. Criteria: whether the test file reads more clearly when grouped, whether a lint rule meant for app code should apply to tests, and how much config to own and defend.
- **Decision & justification:** Declined by student — chose A (supplied a version split into `list changes` and `refetch` describe blocks) but gave no reason. Justification still owed. Result: 0 lint warnings, tests 12/12, coverage 84.29%.
- **Concepts explained:** Warnings don't block the commit; the earlier "lint passes" report missed these warnings because the coach's check filtered the output too narrowly.
- **TODO:** Student picks how to handle the remaining warning and gives a reason; styling changes (`index.css`, class names, `main.tsx`) are still uncommitted.

## 2026-12-14 — GitHub Pages deployment choice

- **Did:** Selected GitHub Pages and provided the intended Vite base path and Actions workflow.
- **Options considered:** GitHub Pages, Netlify, or Vercel. Criteria: repository integration, URL base path, build setup, and secrets. Reading: `docs/TASK.md` → Technical Requirements.
- **Decision & justification:** Declined by student — chose GitHub Pages but replied “default” and then “n/a”; justification still owed.
- **Concepts explained:** Vite's `base` setting controls asset URL paths when the app is hosted under a repository subpath.
- **TODO:** Configure the supplied GitHub Pages workflow; provide a one-line reason for the platform choice when ready.

## 2026-12-14 — Removing the Vite base path

- **Did:** Student chose to remove `base: '/rs-react/'` from `vite.config.ts`.
- **Options considered:** Keep the repository subpath base or remove it for a root-based deployment path. Criteria: the URL path where the deployed app will be served. Reading: `docs/TASK.md` → Technical Requirements.
- **Decision & justification:** Declined by student — chose to remove `base` but replied “n/a”; justification still owed.
- **Concepts explained:** Without this setting, Vite emits root-based asset URLs; a deployment under a repository subpath may require a matching base path.
- **TODO:** Confirm the deployed URL path and provide a reason for removing the base.
