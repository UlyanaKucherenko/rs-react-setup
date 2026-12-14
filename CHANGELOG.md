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

## 2026-12-13 — Stage 4: saved locations plan & state tool

- **Did:** Planned the saved-locations feature. Events: add (click in `MainSection`), remove (click, by `id`), refetch start (click → `loading`, `error` cleared), refetch success (network → new `weather`, `success`), refetch failure (network → `error` + message, old `weather` kept). Add uses the search result's coordinates stored in state (no second geocoding request); duplicates detected by coordinates; a newly added item starts as `success` since its weather is already fetched.
- **Options considered:** `useState` (array + `setX(prev => ...)` per handler) vs `useReducer` (pure `(state, action) => newState`, events as typed actions) — criteria: where the logic of five events lives; how a refetch result lands on the right item if the list changed meanwhile; testing the update logic (e.g. refetch failure) without rendering or network; amount of code. Reading: `docs/hooks.md` → Basic Hooks (`useState`), Advanced Hooks (`useReducer`), react.dev "Comparing useState and useReducer".
- **Decision & justification:** `useReducer` — "the logic of all five events lives in one reducer, a refetch finds the right city by `id` even if the list changes, and error scenarios can be tested separately from React and the network, despite slightly more code." Duplicates by coordinates — "two cities with the same name can be in different countries." Keep old `weather` during refetch loading/error (unlike search, which clears it). New item `status: 'success'` — "the weather was already fetched during search; no need to reload."
- **Concepts explained:** `useState` — the component computes the next state; `useReducer` — the component only reports what happened and the reducer computes it (student's words); reducers must be pure (no `fetch`, `Date.now()`, `crypto.randomUUID()`) and must not mutate state; a functional updater also reads the latest state, so the reducer's advantage is centralizing the rules; `error?: string` — "no error" is a missing field, not `null`.
- **Skills used:** /explain
- **TODO:** Is the same city with different `units` a duplicate? What the user sees when a duplicate isn't added; where `id` and `fetchedAt` are generated (outside the reducer); store the search result's coordinates in state; define the action types.

## 2026-12-14 — Stage 4 (cont.): action types & duplicate check

- **Did:** Defined `SavedLocationAction` as a discriminated union of five actions — `ADD { item: SavedLocation }`, `REMOVE { id }`, `REFRESH_START { id }`, `REFRESH_SUCCESS { id, weather: WeatherData }`, `REFRESH_ERROR { id, error }` — and wrote a first `savedLocationReducer` (new array on every change, new object only for the changed item, `REFRESH_START` keeps old `weather`). `SavedLocation.weather` reuses `WeatherData` instead of repeating its shape.
- **Options considered:** What data each action carries (values that would make the reducer impure — `id`, `fetchedAt` — come from outside in the action). Where to check duplicates — in the reducer (`ADD` ignores an existing city) vs before `dispatch` in the component (criteria: where it's easier to test; what happens if `ADD` is dispatched bypassing the button).
- **Decision & justification:** Duplicate check in the reducer — "the rule is protected no matter where `ADD` is called from, and it's easy to test separately without React. If `ADD` gets an existing city, the reducer returns the original state."
- **Concepts explained:** Discriminated unions narrow `action` by `type` inside `switch`; returning the same `state` reference lets React skip the re-render (`Object.is`); without `exactOptionalPropertyTypes`, `error: undefined` is allowed for `error?: string` but the key stays in the object (`toEqual` vs `toStrictEqual`); avoid circular imports between type files.
- **TODO:** Move `SavedLocationAction` out of `weather.ts` (circular import, `tsc` error); move the reducer out of `types/` and export it; implement the duplicate check in `ADD`; UI feedback when a duplicate isn't added; same city with different `units` — duplicate or not?

## 2026-12-14 — Stage 4 (cont.): reducer moved & duplicate rule

- **Did:** Moved `SavedLocationAction` next to `SavedLocation` in `types/savedLocation.ts` (no circular import) and the reducer to `reducers/savedLocation.ts` (exported). Implemented the duplicate check in `ADD` (`some` by `latitude`/`longitude`, extracted into `isDuplicate`; returns the original `state`).
- **Options considered:** Whether the same city with different `units` is a duplicate — compare by coordinates only vs coordinates + `units` (criteria: what "a saved location" means to the user; whether two cards for one city would confuse; what `SavedLocation.units` represents).
- **Decision & justification:** Coordinates only — "the same location shouldn't be added twice regardless of the selected units; `units` is stored separately for each saved city."
- **Concepts explained:** Comparing floats with `===` is safe here because coordinates come unchanged from the same geocoding response (not computed); `case` has no block scope of its own — a `const` inside it is visible to the whole `switch` (`no-case-declarations`), so the case body needs its own `{ }`.
- **TODO:** Fix `no-case-declarations` in `ADD`; UI feedback when a duplicate isn't added (and that a saved city's units can't be switched by re-adding it); wire `useReducer` in `App`; keep the search result's coordinates in state for `ADD`.

## 2026-12-14 — Stage 4 (cont.): search result state shape

- **Did:** Mapped every `SavedLocation` field to its source for "Add": `id` — generated in the Add handler right before `dispatch` (outside the reducer, e.g. `crypto.randomUUID()`); `name`/`latitude`/`longitude` — geocoding result; `units` — the units of the search; `weather` — the fetched result; `status` — `'success'`. Found that `latitude`/`longitude` were lost inside the effect.
- **Options considered:** A) add a separate state for coordinates next to `cityName` and `weather`; B) one `searchResult` object (`name`, coordinates, `units`, `weather`) or `null`, set once on success (criteria: can `cityName` and `weather` come from different searches; how many setters run on success and how many states reset on a new search; how easy it is to build a `SavedLocation`; units of the request vs units of the result). Reading: react.dev "Choosing the State Structure" — Group related state, Avoid contradictions in state.
- **Decision & justification:** B — "one result object (`searchResult`) with name, coordinates, units and weather keeps the data consistent, lets me update the result with one setState after successful requests, and simplifies building a `SavedLocation` on Add."
- **Concepts explained:** Related values that always change together belong in one state; separate states can contradict each other between updates (e.g. `setCityName` before the weather request — a failed second request leaves a new name with no weather); results should carry their own `units` instead of reading them from the request params.
- **TODO:** Replace `cityName` + `weather` with `searchResult` (type in `types/`); pass it to `MainSection`; Add button enabled only when there's a result; wire `useReducer(savedLocationReducer, [])` in `App`.

## 2026-12-14 — Stage 4 (cont.): styling & weather icons

- **Did:** Started styling the main blocks (layout, `MainSection` card with idle/loading/error/success states). Fixed VS Code format-on-save: user-level per-language settings (`[typescriptreact]`, `[css]`, …) pointed to Prettier and overrode the workspace default — added per-language Oxc overrides in the local, git-ignored `.vscode/settings.json`.
- **Options considered:** Weather icons — A) `public/` folder with string paths; B) keep them in `src/assets` and import them (e.g. a map of static imports) — criteria: are typos caught at build time; cache busting (hashed names vs as-is); deploy under a sub-path (`base`, `import.meta.env.BASE_URL`); where the `weather.code` → icon mapping lives and how it's tested. Reading: Vite "Static Asset Handling" — Importing Asset as URL, The `public` Directory.
- **Decision & justification:** B — "import the icons so errors are caught at build time."
- **Concepts explained:** A string path in `src` isn't processed by Vite — the browser resolves it relative to the page URL and `src/assets` doesn't exist after build; imported assets get hashed URLs; per-language editor settings take precedence over the general default; meaningful `alt` text vs `alt=""` when the description is already shown as text.
- **TODO:** `weather.code` (WMO) → icon mapping (typed keys) and where it lives; `alt` text for the icon; move `MainSection`/`SavedLocations` to CSS Modules; check `styles.active` in `UnitSwitcher`; step 2 — Add button + `useReducer` in `App`.

## 2026-12-14 — Stage 4 (cont.): add & remove saved locations

- **Did:** Wired `useReducer(savedLocationReducer, [])` in `App` (state type inferred from the reducer, no `as`). `handleAdd` builds a `SavedLocation` from `searchResult` (`id` via `crypto.randomUUID()`, `status: 'success'`) and dispatches `ADD`; `handleRemove` dispatches `REMOVE`. `SavedLocations` receives the real list; `onRefresh` is still a stub (per-item refetch is the next decision).
- **Options considered:** How the user learns the current city is already saved — A) compute an "already saved" flag in `App` and pass it to `MainSection` (disabled button / different text); B) show nothing, the reducer already blocks duplicates; C) defer to UI polish (criteria: what the user sees after clicking; where the "same coordinates" rule lives and how to keep two copies from diverging; required by the task vs an improvement).
- **Decision & justification:** A — the button becomes disabled with the text "Saved": "the main duplicate protection stays in the reducer; `App` only computes a flag to show the button as disabled or not."
- **Concepts explained:** Type annotation (`const x: SavedLocation = …` — checks the object fits) vs type assertion (`as` — tells the compiler to trust you); literal widening — without an annotation `status: 'success'` becomes `string` and no longer fits `Status`; `useReducer` requires an initial state (missing it left the state `undefined` and crashed the render); derived values are computed during render, not stored in state or synced with an effect; `handle…` for handler functions vs `on…` for props.
- **TODO:** Compute the "already saved" flag during render and pass it to `MainSection`/`AddLocationBtn`; extract the "same location" check into a shared pure helper used by the reducer and `App`; per-item refetch via `useEffect` — next decision; `App` exceeds `max-lines-per-function` (custom hook decision).

## 2026-12-14 — Stage 4 (cont.): "Saved" flag & shared location check

- **Did:** Extracted `isSameLocation(first, second)` into `utils/` with a local `Coordinates` type; the reducer's `ADD` and `App` both use it. `App` computes `isSaved` during render (`savedLocations.some(...)`) and passes it through `MainSection` to `AddLocationBtn`, which is disabled and shows "Saved ✓" when the current result is already saved.
- **Options considered:** No new decision — implementation of the logged "already saved" flag (A) and the shared-helper TODO. Review fixes: undeclared `Location` type, a prop not destructured, a prop passed without a value, wrong arguments to the helper.
- **Decision & justification:** Unresolved (not student's call) — no new decision point in this step.
- **Concepts explained:** `Location` without an import resolved to the browser's global type from `lib.dom.d.ts` — check type names against globals; structural typing — `SavedLocation` and `SearchResult` fit `Coordinates` because they have the required fields (excess property checks apply only to inline object literals); a JSX prop without a value is `true`; a required prop that isn't destructured or a constant `true` passes the type checker — only behavior tests catch it; single source of truth — in the student's words: "if the rule changed only in the reducer, the button would show 'Add' but clicking would do nothing; one shared function keeps `App` and the reducer consistent."
- **TODO:** Per-item refetch via `useEffect` — next decision; `App` (111 lines) and `SavedLocationItem` (51) exceed `max-lines-per-function` — custom hook / component split; test the "Saved" button behavior (Stage 8).

## 2026-12-14 — Stage 4 (cont.): per-item refetch — trigger & placement

- **Did:** Designed the per-item refetch. Trigger: clicking "↻" dispatches `REFRESH_START`, which sets the item's `status` to `'loading'`; an effect reacts to that change and fetches the weather (the effect must do nothing for other statuses).
- **Options considered:** A) an effect in each `SavedLocationItem` (or a small component/hook inside it); B) one effect in `App` watching the whole `savedLocations` list (criteria: duplicate requests when another item changes; cancelling an in-flight request when the item is removed; independence of two simultaneous refreshes; who calls `dispatch`; StrictMode double-run). Reading: `docs/hooks.md` → Basic Hooks (`useEffect`); react.dev "Synchronizing with Effects" (handling the double run, fetching data), "Lifecycle of Reactive Effects".
- **Decision & justification:** A — "each item updates its own weather, cancels the request on removal via cleanup (`AbortController`), doesn't depend on other cities' updates, and dispatches to update its own state."
- **Concepts explained:** An effect isn't called from a handler — the handler changes data and the effect reacts to it; the effect re-runs when `status` becomes `success`/`error`, so it must guard on `'loading'`; the reducer keeps unchanged items as the same references, so other items' effects don't re-run; unmounting an item runs its cleanup, which aborts the request.
- **TODO:** Pass `dispatch` vs callbacks to the item; choose the effect's dependencies; `REFRESH_SUCCESS`/`REFRESH_ERROR` from the effect, `AbortError` ignored; `SavedLocationItem` is already over `max-lines-per-function` — consider extracting the effect into a custom hook (custom-hook decision).

## 2026-12-14 — Stage 4 (cont.): per-item refetch implemented

- **Did:** Clicking "↻" only calls `onRefresh(id)` → `REFRESH_START`. Each `SavedLocationItem` has an effect that returns early unless `status === 'loading'`, creates an `AbortController`, calls `getWeather(lat, lon, units, signal)`, reports via `onRefreshSuccess`/`onRefreshError` callbacks (ignores `AbortError`), and aborts in cleanup. Dependencies list only the values the effect reads. The callbacks are passed `App` → `SavedLocations` → `SavedLocationItem`; `App`'s success/error handlers are wrapped in `useCallback`.
- **Options considered:** How the item reports results — pass `dispatch` vs callbacks (criteria: what the item needs to know about the reducer). Review: a first version fetched in the click handler — worked, but bypassed `useEffect` (Feature 6) and nothing called `abort()`, so removing an item didn't cancel its request.
- **Decision & justification:** Callbacks (`onRefreshSuccess`, `onRefreshError`) — "callbacks let `SavedLocationItem` not know about the reducer and its action types, keeping the component independent of `App`'s internal logic and of how the parent implements its state, so it's easier to reuse, test and maintain." (Justification given after review.) Effect dependencies — only the values the effect reads, not the whole `location`.
- **Concepts explained:** The item has no local state — its `status`/`weather`/`error` live in the reducer; handler changes data, the effect reacts. Without `useCallback` the callbacks get a new reference on every `App` render, so the effect's cleanup aborts the in-flight request and the effect re-runs (still `'loading'`) → a cancelled request plus a duplicate (student's walkthrough). `dispatch` from `useReducer` is stable, so `useCallback(..., [])` is safe.
- **TODO:** Human-readable refresh error (`err.message` may be "Failed to fetch"; UI shows "Update failed" instead of `location.error`); `App` (129 lines) and `SavedLocationItem` (98) over `max-lines-per-function` — custom-hook decision next; browser check of the four refresh scenarios.

## 2026-12-14 — Stage 5: useLocalStorage & persistence design

- **Did:** Designed persistence of saved locations (Feature 5).
- **Options considered:** A) a `useState`-like hook (`[value, setValue]`) feeding the reducer, synced back with an effect in `App`; B) the hook only syncs — writes the given value on change — plus a read function used as the reducer's lazy initializer; C) a hook wrapping the reducer and returning `[state, dispatch]` (criteria: reusability without a reducer, e.g. for units; reading storage once vs every render — lazy initial state; what to persist — transient `status: 'loading'`, `error`; corrupt JSON and `JSON.parse` returning `any`; testing the hook in isolation). Reading: `docs/hooks.md` → Custom Hooks (react.dev "Building Your Own Hooks"); react.dev `useState` / `useReducer` — Avoiding recreating the initial state.
- **Decision & justification:** B — "`useReducer` stays the single source of truth for the list; the initial state is read from localStorage via lazy initialization; `useEffect` separately saves changes." Read and write live together in the `useLocalStorage` module (the read function exported as the initializer), not in `App`. A saved `status: 'loading'` is reset to `'success'` (when weather exists) on load — "otherwise after a reload `SavedLocationItem` sees `'loading'` and automatically starts a new weather request."
- **Concepts explained:** Lazy initialization reads storage once on mount (third argument `init` of `useReducer`); persisted transient state can trigger effects after reload; a generic hook shouldn't know the shape of the data it stores.
- **TODO:** Where the `loading → success` normalization lives so the hook stays generic; handle invalid JSON without `any`; what to do with `error` on load; test the hook in isolation (Stage 8).

## 2026-12-14 — Stage 5 (cont.): useLocalStorage implemented & stored-data check

- **Did:** Added `src/hooks/useLocalStorage.ts`: generic `getLocalStorage<T>(key, fallback)` (reads, `JSON.parse` in `try/catch`, returns `fallback` on a missing value or invalid JSON) and `useLocalStorage<T>(key, value)` (effect writes `value` on change). `App` uses `getLocalStorage` as the reducer's lazy initializer and calls `useLocalStorage('savedLocations', savedLocations)`. Verified in the browser: putting `123` under the key crashed the render (`locations.map is not a function`) on every reload — the crash prevented the write effect from overwriting the bad value.
- **Options considered:** Guarding against valid-but-wrong stored data — A) a minimal check in `App` (not an array → `[]`); B) a validator `(value: unknown) => value is T` passed to the hook so `JSON.parse` yields `unknown` and no `as T` is needed (criteria: how deep to validate; keeping the hook generic; where knowledge of `SavedLocation`'s shape lives; whether `as` remains; combining with the `loading` normalization). Reading: TypeScript Handbook "Narrowing" — Using type predicates.
- **Decision & justification:** A — "for this task it's enough to check `Array.isArray` in `App` and return `[]` if the data isn't an array; no need to complicate the generic hook with extra typing."
- **Concepts explained:** `as T` on parsed JSON is a promise to the compiler, not a runtime check — `try/catch` catches invalid JSON but not valid JSON of the wrong shape; a render crash on bad persisted data repeats on every reload because nothing overwrites it.
- **TODO:** `Array.isArray` check and `loading → success` normalization in the reducer's initializer in `App`; the `'savedLocations'` key is written twice — use one constant; `localStorage.setItem` can throw (quota/private mode) — guard or accept; `Array.isArray` still lets `[{}]` through — accepted limitation.

## 2026-12-14 — Stage 5 (cont.): stored-data guard & loading reset implemented

- **Did:** lazy initializer in `App` returns `[]` when stored data is not an array and resets `status: 'loading'` → `'success'` on load; storage key moved to the `SAVED_LOCATIONS` constant (`src/constants/storage.ts`); `localStorage.setItem` wrapped in `try/catch` with `console.error`. Browser checks by student: `'123'` → reload starts with an empty list; Slow 3G refresh → reload shows saved weather with status `success`, no request; add / remove → reload keeps the list correct.
- **Options considered:** `setItem` failure (quota / private mode) — guard with `try/catch` vs accept the risk.
- **Decision & justification:** guard `setItem` — "so the app doesn't crash if the browser forbids writing or storage is full."
- **Concepts explained:** lazy initialization — student's explanation: the initializer runs only once; passing `getLocalStorage(...)` directly would read storage on every render although only the first result is used.
- **TODO:** `loading` reset applies even without `weather` (ADD always adds weather) — accepted; `max-lines-per-function` warnings in `App`/`SavedLocationItem` → custom-hook decision.

## 2026-12-14 — Stage 5 (cont.): custom hook boundary for search

- **Did:** decided to extract the search flow from `App` into `useWeatherSearch(searchParams)`; not implemented yet.
- **Options considered:** candidates — search effect in `App` / saved-locations reducer + persistence / per-item refetch in `SavedLocationItem` / extract nothing; hook shapes — `useFetch(url)` / `useAsync(fn)` / `useWeatherSearch(searchParams)`. Criteria: reuse, testability in isolation, cohesion (clear input → output), cost of an extra layer. Reading: `docs/hooks.md` → _Custom Hooks_.
- **Decision & justification:** `useWeatherSearch(searchParams)` → `{ status, error, searchResult }` — "App becomes cleaner and is responsible for app state, not API request details." First idea was `useFetch(url)` for reuse; student found that the search is a chain of two requests (coordinates → weather), so one URL can't be known up front and App would have to merge two statuses.
- **Concepts explained:** a custom hook's boundary is defined by its input → output; a generic hook doesn't fit a dependent request chain.
- **TODO:** saved-locations logic and per-item refetch stay inline for now; `max-lines-per-function` warning in `SavedLocationItem` remains.

## 2026-12-14 — Stage 5 (cont.): useWeatherSearch implemented & repeat search

- **Did:** moved `status` / `error` / `searchResult` state and the search effect from `App` into `src/hooks/useWeatherSearch.ts`; `App` now calls `useWeatherSearch(searchParams)` (139 → 87 lines).
- **Options considered:** effect deps `[searchParams.city, searchParams.units]` (repeat search of the same city does nothing) vs `[searchParams]` (new object per submit re-runs the effect).
- **Decision & justification:** `[searchParams]` — "the user can press Search to refresh the weather for the same city." Resolves the repeat-search question deferred in Stage 3.
- **Concepts explained:** `Object.is` compares primitive deps by value, so unchanged `city`/`units` strings don't re-run the effect.
- **TODO:** `max-lines-per-function` warnings remain in `useWeatherSearch`, `App`, `SavedLocationItem`.

## 2026-12-14 — Stage 5 (cont.): custom hook for per-item refetch

- **Did:** decided to extract the refetch effect from `SavedLocationItem` into a custom hook in `src/hooks/`; not implemented yet.
- **Options considered:** extract logic into a hook / split markup into smaller components / both / leave as is (lint warning only). Reading: `docs/hooks.md` → _Custom Hooks_.
- **Decision & justification:** logic into a hook — "I want the component to be responsible only for rendering." Signature: input — the location (status, id, coordinates, units) + `onRefreshSuccess` / `onRefreshError`; returns nothing — "the component only tells the parent about the click, and the hook reacts to the status change."
- **Concepts explained:** a custom hook doesn't have to return anything; state stays in the reducer (single source of truth), the hook only runs the effect.
- **TODO:** `useWeatherSearch` and `App` still over the `max-lines-per-function` limit.

## 2026-12-14 — Stage 5 (cont.): useWeatherRefresh implemented

- **Did:** moved the per-item refetch effect from `SavedLocationItem` into `src/hooks/useWeatherRefresh.ts` (takes `location`, `onRefreshSuccess`, `onRefreshError`; returns nothing); `SavedLocationItem` 98 → 62 lines, now mostly markup. Behavior unchanged.
- **Options considered:** — (implements the previous entry's decision).
- **Decision & justification:** — (see "custom hook for per-item refetch").
- **Concepts explained:** a hook can be written as `function` or an arrow function — what makes it a hook is the `use` prefix and calling hooks at the top level. Student's explanation of why `useCallback` is still needed: "the effect still depends on these callbacks, so without `useCallback` their new references on every `App` render would run the cleanup and abort other cities' in-flight requests" (the effect then re-runs and sends a duplicate request).
- **TODO:** `useWeatherSearch` (60), `App` (87), `SavedLocationItem` (62) still over the `max-lines-per-function` limit; consistent hook style (`function` vs arrow).

## 2026-12-14 — Stage 5 (cont.): split SavedLocationItem markup

- **Did:** decided to extract the city info block (icon, name, loading/error status) from `SavedLocationItem` into its own component; not implemented yet.
- **Options considered:** extract icon / name + status / temperature / buttons; criteria: what the piece does on its own, reuse (icon and temperature formatting are duplicated in `WeatherCard`).
- **Decision & justification:** city info block (icon + name + status) — "this block shows information about the city separately from the buttons."
- **Concepts explained:** —
- **TODO:** temperature formatting (`convertTemperature(...)°` + `C`/`F`) is duplicated in `WeatherCard` and `SavedLocationItem`.

## 2026-12-14 — Stage 5 (cont.): ItemInfo component implemented

- **Did:** extracted the city info block into `src/components/SavedLocationItem/ItemInfo/` (`ItemInfo.tsx` + `ItemInfo.module.css`, nested inside its only parent); `SavedLocationItem` is now under the `max-lines-per-function` limit. CSS split so each module holds only the classes its component uses.
- **Options considered:** — (implements "split SavedLocationItem markup"); folder: next to other components vs nested inside the parent.
- **Decision & justification:** nested folder, name `ItemInfo` — chosen by student, no reason given.
- **Concepts explained:** React passes all props as one object, so `ItemInfo(location: SavedLocation)` typed the props object itself and `<ItemInfo location={...} />` failed type-checking; CSS Modules return `undefined` for a missing class without a TS/lint error.
- **TODO:** `App` (87) and `useWeatherSearch` (60) still over the limit.

## 2026-12-14 — Stage 5 (cont.): request logic out of useWeatherSearch

- **Did:** extracted the coordinates → weather → result chain into `src/services/fetchCityWeather.ts` (`(city, units, signal) → Promise<SearchResult | null>`, no React); `useWeatherSearch` keeps only state, abort and status transitions and is now under the `max-lines-per-function` limit. Guard changed to `searchParams.city.trim()` — a whitespace-only city no longer triggers a search.
- **Options considered:** move the whole `fetchWeather` out (it calls `set…` from the hook's `useState`) vs move only the non-React request logic; "city not found" signalled by returning `null` vs `throw`.
- **Decision & justification:** only the request logic, returning `null` — "a missing city is an expected search result, while `throw` is for exceptional situations such as network errors."
- **Concepts explained:** state setters live inside the hook, so a function outside it can't call them; a plain async function can be tested without React by mocking `getCityCoordinates` / `getWeather`.
- **TODO:** `App` (87) still over the limit.

## 2026-12-14 — Stage 5 (cont.): App stays as is

- **Did:** tried extracting saved-locations logic into `useSavedLocations`, then reverted; `App` unchanged (87 lines, `max-lines-per-function` warning accepted).
- **Options considered:** extract search state / saved-locations logic (reducer + persistence + handlers) / markup / leave `App` as is; criteria: what extraction adds (the reducer is already testable on its own), cost of an extra layer, how `App` reads now.
- **Decision & justification:** leave `App` as is — "App already reads clearly; extraction would add an extra layer."
- **Concepts explained:** a lint warning doesn't block lint or commits; line limits are a signal to look, not a requirement to split.
- **TODO:** —

## 2026-12-14 — Stage 6: human-readable refresh error

- **Did:** `useWeatherRefresh` now passes "Couldn't update weather" to `onRefreshError` instead of raw `err.message`; `ItemInfo` displays `location.error` instead of a hardcoded "Update failed".
- **Options considered:** set the user-facing text in the hook (stored in `location.error`) vs in the component at render time (hardcoded, `location.error` unused). Context: hook stored raw `err.message` (e.g. "Failed to fetch"), UI showed a fixed "Update failed".
- **Decision & justification:** text set in the hook — "the hook handles the API result and turns the technical error into a user-friendly message; the reducer stores the ready text in `location.error`; the component only displays `location.error`."
- **Concepts explained:** keep UI language consistent (interface is in English).
- **TODO:** —

## 2026-12-14 — Stage 7: Error Boundary design

- **Did:** designed the Error Boundary; not implemented yet.
- **Options considered:** placement — inside `App` around its sections / outside `App` in `main.tsx` / several boundaries per section; criteria: which errors each catches, what stays usable while the fallback shows. Recovery — reload the page vs reset the boundary's state. Reading: `docs/README.md` → Error Boundary (react.dev).
- **Decision & justification:** outside `App` — "it protects the whole app, including `App` itself and its hooks"; fallback: "Something went wrong" / "An unexpected error occurred. Please try again." / "Reload page" button via `window.location.reload()` — "simpler to implement." Trade-off noted: the fallback replaces the whole UI.
- **Concepts explained:** a boundary catches errors only in its children, not in the component that renders it; it doesn't catch errors thrown in event handlers (student: "the error happens in an event handler, not during React rendering"), so the test button sets state and the component throws on the next render; `getDerivedStateFromError` → fallback, `componentDidCatch` → logging.
- **TODO:** test button placement; `window.location.reload` needs mocking in jsdom tests.

## 2026-12-14 — Stage 7 (cont.): Error Boundary implemented

- **Did:** `ErrorBoundary` class (`src/components/ErrorBoundary/`): `getDerivedStateFromError` → `hasError`, `componentDidCatch` logs via `console.error`, fallback "Something went wrong" + "Reload page" (`window.location.reload()`); wraps `<App />` in `main.tsx`. `ErrorTestButton` in the header: click sets `shouldThrow`, the next render throws. Fallback styles use the design tokens from `App.css`. Verified in the browser by the student: test button → fallback + console error → "Reload page" → app restored with saved locations.
- **Options considered:** — (implements "Error Boundary design"); test button placement — chosen by student (header).
- **Decision & justification:** — (see "Error Boundary design").
- **Concepts explained:** tokens in `:root` are available to the fallback because `App.css` loads with the module even if `App` throws during render.
- **TODO:** tests for the boundary in Stage 8.
