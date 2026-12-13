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
