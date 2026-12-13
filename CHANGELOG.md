# Decision log — Weather Dashboard (Task 1)

## 2026-12-11 — Stage 0: environment check

- **Did:** Verified the starter setup: `pnpm dev` serves the placeholder page at localhost:5173, `pnpm test` passes, `pnpm lint` and `pnpm format` report no issues, `pnpm build` type-checks and produces `dist/` (git-ignored).
- **Options considered:** None — tooling only, no design decision.
- **Decision & justification:** No decision required at this stage.
- **Concepts explained:** `lint`/`format` are check-only commands (they report problems, never modify files); `lint:fix`/`format:fix` apply fixes. Husky runs checks on pre-commit and tests on pre-push.
- **TODO:** Stage 1 — explore the Open-Meteo APIs and sketch the component/state plan.

## 2026-12-11 — Stage 1: Open-Meteo API exploration & temperature storage

- **Did:** Explored the Open-Meteo Geocoding API (city name → lat/lon) and the Forecast API (lat/lon → current weather). Tested requests in the browser; added `weather_code` (WMO code, needed for `weather.code`) and `temperature_unit=fahrenheit` / `wind_speed_unit=mph` for imperial units; confirmed the response reports its units in `current_units`.
- **Options considered:** What `tempC` holds for an imperial location — A) store the fetched value as-is, B) always fetch °C and convert on display, C) fetch in the selected units and convert to °C before saving. Criteria: honesty of the `tempC` name, the "fetch in the selected units" requirement, where conversion logic lives and how it's tested, switching units later.
- **Decision & justification:** C — "`tempC` always represents Celsius regardless of the units chosen at request time, and switching units for display needs no new API request, only `tempC * 9 / 5 + 32`."
- **Concepts explained:** WMO weather codes; `current_units` in the response; the API snaps coordinates to its grid.
- **TODO:** Prepare answers: why C over B; rounding after the double conversion; display units — per-location `units` vs the search selector. Still open in Stage 1: "city not found" response; which geocoding result to use; which fields to display.

## 2026-12-11 — Stage 1 (cont.): API error cases, geocoding result & displayed fields

- **Did:** Checked the geocoding response for a non-existent city: HTTP 200 with no `results` key at all.
- **Options considered:** Which geocoding result to use — the first one vs letting the user pick from a list (criteria: UI/test complexity vs value for the user). Which fields to display — A) only task fields (temperature + condition from `code`), B) extra fields (feels-like, humidity, wind) in the search card only, C) extend the saved-location type (criteria: deviation from the fixed type, extra test surface, wind unit conversion, consistency between search and saved cards).
- **Decision & justification:** Geocoding result — first result for now; final decision Deferred by student until the search feature (Stage 3). Displayed fields — A: "don't deviate from the task, and save time."
- **Concepts explained:** "City not found" is a successful request with no data: `response.ok` is true and `catch` won't fire, so the JSON content must be checked; modelling it as optional `results?: GeocodingResult[]` makes TypeScript force that check. Three error kinds: empty result (200), bad request (4xx), network failure (fetch rejects).
- **TODO:** Handle `results: []` the same as a missing `results`; check a 4xx response before Stage 3; drop unused fields from the forecast request. Next: component/state plan.

## 2026-12-11 — Stage 1 (cont.): component & state plan

- **Did:** Sketched the component tree: `App` → `SearchBar` (city input, C/F units switch, Search button disabled while loading), `MainSection` (city name, temperature, weather icon, "Add to saved"; empty-state hint before the first search; loader while fetching), `SavedLocations` → `SavedLocationItem` (name, icon, temperature, Remove, Refresh; empty-state hint), `ErrorBoundary` with a test-error button. Mapped each piece of state to who changes and who reads it.
- **Options considered:** Where each piece of state lives (criterion: the closest common parent of every component that changes or reads it). What triggers the search effect — A) a separate "submitted query" state, B) setting `status` to "loading" on submit, C) a search counter (criteria: what ends up in the dependency array, whether typing re-runs the effect, repeated search for the same city, readability/testability).
- **Decision & justification:** Units, search status/error, search result and the saved list live in `App` — each is changed or read by more than one component. Input text (`city`) lives in `SearchBar` and is passed up via a callback on Search — "it is changed and displayed only inside `SearchBar`; `App` only needs the final value to build the request after Search." Search trigger — Deferred by student until Stage 3.
- **Concepts explained:** Lifting state up (siblings can't read each other's state; data flows down via props); callback props to pass a value up on submit; the dependency array re-runs an effect on any change of its values, so a controlled input's value in deps fires on every keystroke; the draft input vs the submitted query; the displayed city name comes from the API response, not the input.
- **TODO:** Missing in the plan: search error state in `MainSection`; per-item loading/error in `SavedLocationItem`; type for `status` (`Status` from the task); Refresh in `MainSection` is beyond the task — keep or drop; `ErrorBoundary` is a wrapper — what it wraps and where the trigger button sits (Stage 7). Next: Stage 2 — layout, controlled input, units selector.

## 2026-12-11 — Stage 2: build order, file structure & default units

- **Did:** Planned the first slice of Stage 2 — an `App` skeleton rendering placeholder `SearchBar`, `MainSection` and `SavedLocations` components.
- **Options considered:** Build order — top-down (`App` with stubs first) vs bottom-up (`SearchBar` complete first) (criteria: how soon the result is visible in the browser, how easy it is to check props flow top-down). File structure — one file per component vs one folder per component (criteria: where styles and tests live, navigation as the component count grows). Default units — `metric` vs `imperial`.
- **Decision & justification:** Top-down — "I want to see the result in the browser right away." Folder per component — "styles and tests live next to their component; grouping related files makes navigation and maintenance easier as the project grows." Default `metric` — "Celsius is widely used in Europe, and users can still switch to Fahrenheit."
- **Concepts explained:** The starter smoke test looks for a "weather dashboard" heading — keep it or update the test deliberately; `StrictMode` runs effects twice in development (relevant in Stage 3).
- **TODO:** Implement the skeleton, then the controlled city input and the units selector.

## 2026-12-11 — Stage 2 (cont.): naming & units selector

- **Did:** Moved components to `src/components/<Name>/<Name>.tsx`, switched section headings to `<h2>` (single `<h1>` per page), unified components as function declarations, fixed formatting (single quotes).
- **Options considered:** Folder naming — PascalCase vs kebab-case (criteria: consistency with component/file names, import paths, case sensitivity on Linux CI). File naming — `index.tsx` vs `<Name>.tsx`. Units selector — `<select>`, radio group in a `<fieldset>`, or toggle buttons (criteria: built-in accessibility and keyboard support, how easily CSS matches the mockup, how tests query it by role).
- **Decision & justification:** PascalCase folders — "the folder name matches the React component; easy to find the component and its files; one naming style across the project." `<Name>.tsx` files — "easier to find files in the code editor." Toggle buttons — "as in the mockup."
- **Concepts explained:** One `<h1>` per page and heading levels as document structure; `placeholder` is not a label (accessible name comes from a label, and RTL queries by it); controlled input (`value` + `onChange`).
- **TODO:** Add a label to the city input; implement the controlled input and the units toggle.

## 2026-12-13 — Stage 2 (cont.): controlled input, units toggle & styling

- **Did:** Implemented `SearchBar` as a `<form>` with `onSubmit` (trimmed, empty input ignored) passing the city up via `onSearch`; a reusable `InputText` (controlled input, clear button, visually hidden `<label>` linked via `useId`); a `UnitSwitcher` with two toggle buttons (`type="button"`, `aria-pressed`). Units state lives in `App` and flows down as `units` + `onUnitChange`. Added `types/weather.ts` (`Units`), CSS Modules per component and a global `App.css`.
- **Options considered:** Units state type — A) store `'metric' | 'imperial'` and let `UnitSwitcher` render "°C/°F", B) store `'C' | 'F'` and map at the boundary (criteria: how many places know both types, whether TypeScript catches a forgotten mapping, testability). Styling approach — CSS Modules. Input as a separate component vs inline in `SearchBar`.
- **Decision & justification:** A — "metric and imperial represent two measurement systems; this makes the selected system explicit in the state and lets me derive the required API parameters from it." CSS Modules — "styles are scoped to components and avoid class name conflicts; they keep styles organized as the project grows." Separate `InputText` — "keeps `SearchBar` simpler, makes the input reusable, and lets me manage its styles and behavior independently." Units in `App` (confirmed in code) — "App manages shared state; the selected units are needed beyond the search."
- **Concepts explained:** Accessible name — `placeholder` is not a label; `<label htmlFor>` + `useId`, visually hidden text; no interactive elements inside `<label>`; `aria-pressed` for toggle buttons and the redundant role word in `aria-label`; a `<button>` inside a `<form>` submits by default; the editor formatter vs the project's `oxfmt` config; Open-Meteo uses `temperature_unit=celsius|fahrenheit`, so a mapping from `Units` is needed.
- **TODO:** Group label for the units toggle; make the `InputText` label a prop (it's hardcoded "City name"); remove `console.log` in `App` once search is wired; decide whether saved cards show their own `units` or the current toggle (Stage 4).

## 2026-12-13 — Stage 3: search effect trigger & cleanup

- **Did:** Chose how the search effect is triggered and cleaned up before implementing the fetch.
- **Options considered:** Trigger — A) a separate "submitted query" state (`{ city, units }`), B) `status` set to "loading" on submit, C) a search counter (criteria: dependency array contents and `exhaustive-deps`, repeated search for the same city and `Object.is` comparison, units switch after a search, readability). Cleanup — A) `ignore` flag, B) `AbortController` (criteria: network traffic, telling an abort apart from real errors, the geocoding → forecast chain, `StrictMode` double run, testability). Reading: react.dev `useEffect` → Fetching data with Effects; MDN `AbortController`.
- **Decision & justification:** Trigger A — "it stores exactly the parameters the user submitted; a repeated search for the same city creates a new object; switching units doesn't trigger a request; it reads well: submitted query changed → run the effect." Cleanup B — "it cancels the previous request when the user submits a new search, so no unnecessary requests run and stale data isn't shown."
- **Concepts explained:** The dependency array compares values with `Object.is` — the query object itself must be the dependency (destructured strings would block a repeated search); the effect must skip the initial "no query yet" state; an aborted `fetch` rejects with `AbortError`, which must not be shown as a user-facing error; race conditions between overlapping requests.
- **TODO:** Decide where the fetch code lives; implement the search with loading and error states.

## 2026-12-13 — Stage 3 (cont.): where the fetch code lives

- **Did:** Chose the structure for the request code before implementing it.
- **Options considered:** A) everything inline in `useEffect` in `App`, B) a separate API module with plain async functions (params + `signal` in, data out or throw), called from the effect, C) a custom hook (`useWeatherSearch`) owning the effect and its state (criteria: testing "not found" / 4xx / °F→°C conversion without rendering, reuse for the saved-item refetch in Stage 5, what's left in `App`, when logic earns its own hook). Reading: `docs/hooks.md` → Custom Hooks.
- **Decision & justification:** B — "requests live separately from components, they are easier to test and can be reused to refresh saved cities, and `App` stays responsible for application state."
- **Concepts explained:** Separating side-effect orchestration (the effect and state in a component) from data access (pure async functions); passing an `AbortSignal` down to `fetch`.
- **TODO:** Implement the API module and the search effect with loading and error states. Revisit a custom hook for the per-item refetch (Stage 5).

## 2026-12-13 — Stage 3 (cont.): API function contracts

- **Did:** Defined the API module contract: `getCityCoordinates(city, signal)` → `CityCoordinates { name, latitude, longitude } | null` and `getWeather(latitude, longitude, units, signal)` → `WeatherData { tempC, code, fetchedAt }`. Added response types for Geocoding and Forecast.
- **Options considered:** One combined function vs two (geocoding, weather). Return raw API responses vs app-shaped data. "City not found" — return `null` vs throw (criteria: telling not-found / HTTP error / network / `AbortError` apart, where the user-facing text is built, testability). `fetchedAt` — API measurement time (string) vs the moment the app received the data (number, as in `SavedLocation`).
- **Decision & justification:** Two functions — "each function does one job; they're easier to test and reuse." App-shaped return values (so the °F→°C conversion lives in `getWeather`) — "so the app receives only the data it needs, in a format convenient for further use." Not found → `null` — "`null` means the city wasn't found; the user-facing text is built in `App`." `fetchedAt: number` — "it's the moment the app received the data from the API."
- **Concepts explained:** A function's return type as its contract; `fetch` doesn't throw on 4xx/5xx, so API functions throw on `!response.ok` while `null` signals "not found"; the effect then has three paths (null → not-found message, `AbortError` → ignore, other errors → generic message); types should describe only fields that are requested and used (required fields that never arrive mislead the compiler).
- **TODO:** Use `Units` instead of `string` for the units parameter and map it to `celsius`/`fahrenheit`; trim response types to requested fields; implement the function bodies.

## 2026-12-13 — Stage 3 (cont.): API implementation & rounding

- **Did:** Implemented `getCityCoordinates` (`URLSearchParams`, `count=1`, throws on `!response.ok`, `results?.[0] ?? null` covers missing and empty results) and `getWeather` (maps `Units` → `celsius`/`fahrenheit`, throws on `!response.ok`, converts °F→°C via a pure `fahrenheitToCelsius` for `imperial`, `fetchedAt: Date.now()`). Response types trimmed to the requested fields; `WeatherResponse` applied to the parsed JSON.
- **Options considered:** Where to round the temperature — A) when storing (in `getWeather`), B) when displaying (criteria: precision after a later °C→°F display conversion — e.g. 4.4 °C → 39 °F vs 40 °F; how many places round).
- **Decision & justification:** B — "`tempC` keeps the exact value and the component rounds it only for display; this preserves data precision and allows further calculations."
- **Concepts explained:** `response.json()` returns `any` — annotating the result restores type checking, but it's a promise to the compiler, not a runtime check; a TypeScript type doesn't strip extra runtime fields.
- **TODO:** `getCityCoordinates` returns the full API object (extra fields) — return only `name`/`latitude`/`longitude` before Stage 4; align `signal` optionality and `unit`/`units` naming; drop unneeded `timezone`/`forecast_days`; shared display helper for °C→°F + rounding.

## 2026-12-13 — Stage 3 (cont.): units — request vs display

- **Did:** Revisited the search trigger after review: the effect depended on a `searchCity` string (repeat search of the same city didn't re-run it) and read `units` without listing it as a dependency (`exhaustive-deps` warning). Discussed what the units toggle should affect.
- **Options considered:** A) keep `{ city, units }` in the submitted query — the API returns the selected units and `getWeather` converts °F→°C; B) drop `units` from the request — always fetch Celsius, the toggle only affects display (criteria: how many branches stay in `getWeather`; whether toggling the units should hit the network and show a loader).
- **Decision & justification:** B — "if we always request °C, `getWeather` becomes simpler: no `units` checks and no conversion. The toggle affects only how the temperature is displayed, not the API request."
- **Concepts explained:** `Object.is` on dependencies — two equal strings are the same, so a repeat search doesn't re-run the effect, while a new object on every submit always does; an effect must list every reactive value it reads; data stored in one canonical unit + conversion at render makes a units switch a display concern (pure helper called during render, `units` passed as a prop).
- **TODO:** Submitted query becomes a new `{ city }` object per Search; remove `units` and the °F→°C conversion from `getWeather` (and `fahrenheitToCelsius` if unused); reset `error` on a new search; rename the `catch` variable (`no-shadow`); pure display helper (°C→°F + `Math.round`) with `units` passed to `MainSection`; Stage 4 — decide what `SavedLocation.units` means for display (per-card units vs the current toggle).

## 2026-12-13 — Stage 3 (cont.): search flow complete

- **Did:** Wired the search in `App`: submitted query is a new `{ city }` object per Search (effect depends on it, so a repeat search re-runs it); the effect resets `weather`/`error`, sets `loading`, chains `getCityCoordinates` → `getWeather` with one `AbortController`, and handles three paths (`null` → "City not found", `AbortError` → ignored, other errors → generic message). `getWeather` always requests Celsius. Found city name comes from the API (`cityName`). Added a pure `convertTemperature(tempC, units)` helper (°C→°F + `Math.round`) used by `MainSection`, which receives `units` as a prop. Review fixes: stale `error` between searches, shadowed names, reversed conversion formula, naming of `searchParams` vs found `cityName`.
- **Options considered:** Repeat search of the same city — A) always refetch, B) skip and reuse the last result, C) reuse until `fetchedAt` is older than N minutes (criteria: what the user expects from pressing Search again — same or fresh data; how to compare cities when only the typed text is known — case/spaces, same name in different countries; extra state and code; where the task already defines caching and refetch — `SavedLocation.weather` "cached result" + per-item refetch; API load).
- **Decision & justification:** Deferred by student — revisit in Stage 4–5 once saved locations with `fetchedAt` and per-item refetch exist. Until then a repeat search always refetches.
- **Concepts explained:** Race condition walkthrough in the student's words: on a new search React first runs the old effect's cleanup (`controller.abort()`), the pending `await fetch` rejects with `AbortError`, the `catch` returns early, so neither `setError` nor `setWeather` runs for the stale request. StrictMode mounts → cleans up → re-runs effects in development, which shows up as a cancelled request in the Network tab.
- **TODO:** Initial "no search yet" value is `{ city: '' }` — reconsider an explicit empty value; `getCityCoordinates` returns the full API object — trim to `name`/`latitude`/`longitude`; `App` exceeds `max-lines-per-function` — revisit a custom hook (Stage 5); `MainSection` uses a global `main-section` class (CSS Modules decision); Stage 4 — saved locations (task: "the chosen units apply to this search and are stored with the resulting saved location").

## 2026-12-13 — Stage 4 prep: units decision revisited (request in selected units)

- **Did:** Re-read the task while preparing Stage 4: Feature 3 requires fetching weather "in the selected units", and Feature 2 says the chosen units "apply to this search and are stored with the resulting saved location". The earlier decision (always request Celsius, toggle affects display only) didn't match this; the requirement wasn't shown to the student when that decision was made.
- **Options considered:** Keep B and argue that displaying in the selected units satisfies the requirement; return to A — `units` in the request, `getWeather` maps it to `temperature_unit` and normalizes to `tempC`; a hybrid. Then — what the toggle does to an already shown result: affects only the next search vs re-renders the current result in new units (criteria: the task wording "apply to this search", what the user expects, what `SavedLocation.units` means).
- **Decision & justification:** A — "even if the app shows the correct temperature in °F, the request itself is sent in °C; a reviewer can check the API parameters and see it doesn't match the task." Toggle affects only the next search — "the task says units apply to this search; the user chose °F and pressed Search, so this search is in °F; switching to °C afterwards shouldn't unexpectedly change the previous result."
- **Concepts explained:** Re-checking a decision against the spec; a search result carries the units it was requested in (same meaning as `SavedLocation.units`), so display uses the result's units, not the current toggle.
- **TODO:** `searchParams` becomes `{ city, units }` captured at Search time; `getWeather` maps `units` → `temperature_unit` and converts °F→°C into `tempC`; `MainSection` displays in the units of the search, not the live toggle; supersedes "units — request vs display" (B).
