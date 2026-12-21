# Decision log — Character Catalog (Task 2)

## 2026-12-17 — Router choice

- **Did:** Reviewed the task requirements and chose the routing library. No code changed yet.
- **Options considered:** React Router vs TanStack Router. Criteria: the API actually needed (nested layouts, path params, search params), the data-loading model, bundle size and learning cost, and how the router pairs with later state/query library choices. Reading: `docs/router.md` → _Getting Started_ / _API Reference_; TanStack Router official docs.
- **Decision & justification:** React Router — "I choose React Router because my catalog needs a simple API, dynamic and nested routes, data loading, error handling, and convenient URL-based filtering"
- **Concepts explained:** Scope of the task (features, tests, deploy) and how decisions are recorded.
- **TODO:** Decide data vs declarative mode; decide the URL schema for page / selected detail / search; testing strategy; E2E scope & structure.

## 2026-12-17 — React Router mode

- **Did:** Chose how routes are defined and where data loading and errors are handled. No code changed yet.
- **Options considered:** Declarative mode (`<BrowserRouter>` / `<Routes>`, components fetch their own data) vs data mode (`createBrowserRouter` + `<RouterProvider>`, route-level `loader` / `errorElement`). Criteria: the size of this app, where loading and error states should be handled, testability. Reading: `docs/router.md` → _Getting Started_ and _API Reference_ (RouterProvider, BrowserRouter).
- **Decision & justification:** Data mode — "I want React Router to handle data loading and route-level errors through loaders and errorElement, keeping my components focused on displaying data."
- **Concepts explained:** The difference between declarative and data mode; what a route `loader` and `errorElement` are responsible for.
- **TODO:** Decide the URL schema for page / selected detail / search; testing strategy; E2E scope & structure.

## 2026-12-17 — URL schema

- **Did:** Chose where page, search and the selected character live in the URL, and how they affect each other. No code changed yet.
- **Options considered:** Everything in search params (`/?page=2&search=rick&details=5`) vs everything in the path (`/:page/:id`) vs a mixed schema (some values in the path, some in search params). Criteria: shareable/bookmarkable links, back/forward behavior, the visible state always matching the URL, what each route's loader needs (`params` vs `request.url`), how "no value" is expressed. Reading: `docs/router.md` → _Basic Routing_ (URL values) and _Hooks_ (`useSearchParams`, `useParams`).
- **Decision & justification:** Mixed URL structure — "A character has its own ID, so it goes in the path. Search and page are list settings, so they go in query parameters. A new search resets the page to 1 and closes the details. Changing the page also closes the details but keeps the search." Student's example for page 2, search `rick`, character 5 open: `/character/5?page=2&search=rick`; same list with no character selected: `/?page=2&search=rick`.
- **Concepts explained:** Path params vs search params; that a loader can read both `params` and `request.url`.
- **TODO:** Sketch the route tree (list, detail, About, 404 and their nesting); testing strategy; E2E scope & structure.

## 2026-12-18 — Route tree: where the detail route sits

- **Did:** Placed the `character/:id` route in the route tree. No code changed yet.
- **Options considered:** `character/:id` as a child of the list route vs a sibling of the list inside the shared layout vs a standalone top-level route. Criteria: what must stay on screen when a character opens, which component holds the `Outlet`, what a top-level route would see of the shared header and list. Reading: `docs/router.md` → _Basic Routing_ (nested routes, `Outlet`).
- **Decision & justification:** Child of the list route — "character/:id is a child of the list route. The list stays on the screen, and the details open in its Outlet."
- **Concepts explained:** A parent route's component stays rendered while a child route renders into its `Outlet`.
- **TODO:** Place the remaining routes (shared layout, About, 404); testing strategy; E2E scope & structure.

## 2026-12-18 — Route tree: shared layout and About

- **Did:** Placed the About route relative to the shared layout and the list route. No code changed yet.
- **Options considered:** About as a child of the shared layout (sibling of the list) vs a child of the list route vs a standalone top-level route. Criteria: what must stay on screen when About is open (header/navigation, list), which component holds the `Outlet`. Reading: `docs/router.md` → _Basic Routing_ (nested routes, `Outlet`).
- **Decision & justification:** Child of the layout route, sibling of the list — "About is a child of the layout route, next to the list route. The header with navigation stays on the screen. The list is not shown."
- **Concepts explained:** Sibling routes replace each other in the parent's `Outlet`; the parent layout stays rendered.
- **TODO:** Place the 404 route; testing strategy; E2E scope & structure.

## 2026-12-18 — Route tree: 404

- **Did:** Placed the 404 route, completing the route tree: layout → list (→ `character/:id`), About, `*`. No code changed yet.
- **Options considered:** 404 (`*`) as a child of the shared layout vs a standalone top-level route outside the layout. Criteria: whether the header/navigation should stay on screen for an unknown address, how the user gets back to the app. Reading: `docs/router.md` → _Basic Routing_.
- **Decision & justification:** Child of the layout, sibling of the list and About — "The header stays on the screen when the user opens an unknown page, for example /unknown. The 404 route (\*) is a child of the layout, next to the list and About. I want the header to stay so the user can use the navigation to go to the main page or other existing pages."
- **Concepts explained:** A catch-all `*` route matches any path no other route matched.
- **TODO:** Implement router setup + shared layout with `Outlet`; testing strategy; E2E scope & structure.

## 2026-12-20 — Shared layout and header links

- **Did:** Student installed `react-router` (`pnpm add react-router`) and wrote `src/components/Layout.tsx`: a `<header>`, and a `<main>` holding the `Outlet` for child routes. Chose the link component for the header navigation, then added a `<nav>` with two `NavLink`s (`/` and `/about`).
- **Options considered:** `Link` vs `NavLink` for the header navigation. Criteria: what each one does beyond navigating, whether the header needs to show which page is open. Reading: `docs/router.md` → _Navigating_.
- **Decision & justification:** `NavLink` — "I choose NavLink for the header because it adds the active class to the current page automatically. Link only navigates and does not know which page is open."
- **Concepts explained:** `Outlet` as the place where a parent route renders its matched child. How `NavLink` decides it is active, and the special case of `to="/"` — student explained it back: "Every URL starts with /, so React Router has a special rule: a link to / is active only on the root page. On /about only the About link is active. This works even without end."
- **TODO:** Create the router and connect it in `src/main.tsx`; testing strategy; E2E scope & structure.

## 2026-12-20 — Where the route definitions live

- **Did:** Chose the file for the route definitions, then wrote `src/router.tsx`: an exported `routes` array with one route (`/` → `Layout`, empty `children`) and an exported `router` from `createBrowserRouter(routes)`. A first draft had `/about` as a top-level sibling of the layout; the student spotted why that loses the header and removed it. Lint, type check and format pass.
- **Options considered:** Open question — which file holds the route definitions and why. Criteria: what tests will need to import, what `src/main.tsx` should be responsible for. Reading: `docs/router.md` → _Getting Started_ and _API Reference_ (`RouterProvider`).
- **Decision & justification:** A separate `src/router.tsx` exporting the routes array — "I will keep the routes in a separate file, src/router.tsx. It has an array of routes: the path, the component and the nested routes. Tests can import this array without starting the whole app from main.tsx."
- **Concepts explained:** A route on the same level as the layout replaces it instead of rendering inside it — student explained it back: "the header will not show because About is not a child of the layout route."
- **TODO:** Connect the router in `src/main.tsx`; testing strategy; E2E scope & structure.

## 2026-12-20 — Router connected in main.tsx

- **Did:** Student replaced `<App />` in `src/main.tsx` with `<RouterProvider router={router} />`. Student also changed `src/App.tsx` to render `<Layout />` and added `src/App.css` (bold style for the active nav link); neither is imported by the running app. Lint, type check and format pass; the starter smoke test `src/App.test.tsx` now fails (`useLocation() may be used only in the context of a <Router> component`).
- **Options considered:** Open question put to the student — what replaces `<App />` in `main.tsx`, and what happens to `src/App.tsx`. Reading: `docs/router.md` → _API Reference_ (`RouterProvider`).
- **Options considered (App.tsx):** Remove `App` and its test vs make `App` the entry point that renders `RouterProvider` vs keep `App` rendering `Layout` and wrap the test in a router. Criteria: who still uses `App` afterwards, what the test should prove, the earlier decision that tests import the routes array.
- **Decision & justification:** Remove `src/App.tsx` and its test — "I choose to remove App.tsx and its test. Only the old test uses it now. My new test will use the routes array and check the real pages."
- **Concepts explained:** Router components need a router above them in the tree — student explained the failing test: "NavLink needs the current URL to know which link is active. It gets the URL from the router. In the app, RouterProvider gives it. The test renders <App /> without a router, so NavLink fails."
- **Decision & justification (stylesheet):** Rename `src/App.css` to `Layout.css` and import it in `Layout.tsx` — "I will import it in Layout.tsx and rename it to Layout.css, because the navigation is in the Layout component."
- **Follow-up (same day):** Student deleted `src/App.tsx` and `src/App.test.tsx`, moved the layout into `src/components/Layout/Layout.tsx`, and turned the stylesheet into a CSS Module (`Layout.module.css`, class `navLink` on the List link) instead of the plain `Layout.css` named in the decision above — no reason given for the switch yet. Ran the app and reported: `/` shows the header with List highlighted and an empty `<main>`; `/about` shows React Router's default 404 without the header "because this route does not exist yet". Lint, type check and format pass. Review finding: the built CSS selector is `._navLink_…._active_…` while `NavLink` adds the literal class `active`, so the bold rule does not match; raised with the student. Student fixed it herself with `.navLink:global(.active)`. Still open from review: the About link has no `className`, so the rule does not reach it.
- **TODO:** Give the About link the same class; add the list route as decided below; write the first routes-based test so `pnpm test` is green again; add child routes; testing strategy; E2E scope & structure.

## 2026-12-20 — How the list route is written

- **Did:** Worked out how the list route is expressed in the route config so it shows on `/` and on `/character/:id` and can still have children. No code changed yet.
- **Options considered:** List as an index route (`index: true`) vs list as a route without `path` (layout route) with its own children. Criteria: the list must render at the parent's URL `/`, must stay on screen at `/character/5`, and must be able to have child routes — index routes cannot have children. Reading: `docs/router.md` → _Basic Routing_ (index routes, layout routes).
- **Decision & justification:** Pathless layout route with two children — "The list is a layout route without path. It has two children: an index route for / and character/:id for the details. The list has its own Outlet, so it stays on the screen in both cases."
- **Concepts explained:** Index routes (student: "Use an index route: index: true instead of path. It is shown in the parent's Outlet at the parent's URL."); index routes cannot have children; layout routes without `path`.
- **TODO:** Write the list component (placeholder, with `Outlet`) and add it to `src/router.tsx`; first routes-based unit test; testing strategy; E2E scope & structure.

## 2026-12-20 — First routes-based smoke test

- **Did:** Student wrote `src/router.test.tsx` on her own initiative, so the test run is not empty before pushing: it builds a `createMemoryRouter` from the exported `routes` with `initialEntries: ['/']`, renders `RouterProvider`, and checks the header heading is shown. `pnpm test` passes (1 test); lint, type check and format pass.
- **Options considered:** None presented — the test was written before the testing-strategy decision point was reached.
- **Decision & justification:** Unresolved (not student's call) — the overall testing strategy (what gets a unit/RTL test vs an E2E test, how the network is mocked) has not been asked yet; this smoke test follows the earlier logged decision that tests import the routes array.
- **Concepts explained:** The pre-commit hook runs harness check, lint and format; the test run happens on pre-push.
- **TODO:** Commit this step; write the list component (placeholder, with `Outlet`) and add it to `src/router.tsx`; testing strategy; E2E scope & structure.

## 2026-12-20 — List route placeholder

- **Did:** Student committed the previous step (`baee45d feat: add router, layout and routing tests`), gave the About link the `navLink` class, wrote `src/components/CharacterList/CharacterList.tsx` (a `<section>` with an `<h2>` and an `Outlet`), and added it to `src/router.tsx` as a route without `path` whose only child is an index route rendering `<p>characters</p>`. Implements the logged "How the list route is written" decision. Lint, type check, format and the unit test pass.
- **Options considered:** What the index route renders when no character is selected: nothing vs a hint vs something else. Criteria: the element lands in the list's `Outlet` where details will appear; the task's "On first load no item is selected".
- **Decision & justification:** A hint — "The index route shows a hint: "Select a character to see details", because the user understands that the characters can be clicked."
- **Concepts explained:** The index child renders in the same `Outlet` the detail route will use. Browser router vs memory router in tests — student explained it back: "The app router takes the URL from the browser, and all tests would share it. createMemoryRouter keeps the URL in memory, so each test gets a new router and starts at its own URL. The routes are the same as in the app."
- **TODO:** Replace the placeholder text with the hint; add `character/:id`; testing strategy; E2E scope & structure.

## 2026-12-20 — Detail route placeholder

- **Did:** Student replaced the index placeholder with the hint text, wrote `src/components/CharacterDetails/CharacterDetails.tsx` (an `<aside>` showing the `id` read with `useParams`), and added it to `src/router.tsx` as `character/:id`, a child of the list route next to the index route. She also gave `CharacterList` a CSS Module and a "List empty" placeholder. Implements the logged URL-schema and route-tree decisions; no data loading yet. Lint, type check, format and the unit test pass.
- **Options considered:** None new — this step implements decisions already logged.
- **Decision & justification:** n/a for this step — see "URL schema" (2026-12-17) and "Route tree: where the detail route sits" (2026-12-18).
- **Concepts explained:** Reading a path param with `useParams`. Student checked nesting in the browser and reported: "On /character/5 I still see "Characters", so the list stays on the screen. The hint is gone, and I see "Character 5" in its place." Type of a path param — student explained it back: "The type is string | undefined. It is a string because the value comes from the URL, and a URL is always text. It can be undefined because TypeScript does not know if the route has :id."
- **TODO:** Commit this step; add About and 404 routes; data loading for list and details; testing strategy; E2E scope & structure.

## 2026-12-20 — About and 404 routes

- **Did:** Student committed the previous step (`30bb11d feat: add character list and details routes`), then wrote `src/components/About/About.tsx` (author name, GitHub link, link to the RS School React course) and `src/components/NotFound/NotFound.tsx` (message plus a `Link` back to `/`), and added both to `src/router.tsx` as children of the layout: `/about` and `*`. Implements the logged "Route tree: shared layout and About" and "Route tree: 404" decisions. Lint, type check, format and the unit test pass.
- **Options considered:** None new — this step implements decisions already logged.
- **Decision & justification:** See "Route tree: shared layout and About" and "Route tree: 404" (2026-12-18).
- **Concepts explained:** A route must match the whole URL: `character/:id` matches exactly two segments, so `/character/5/abc` falls through to `*` inside the layout. Student observed it in the browser ("I see the header and "Page not found". There is no list and no details."); the reason was explained by the coach, not stated by the student. Student also made the child paths consistent (`about` instead of `/about`).
- **TODO:** Commit this step; data loading for list and details; testing strategy; E2E scope & structure.

## 2026-12-20 — API response types

- **Did:** Student looked at the Rick & Morty API response and wrote `src/types/character.ts`: `CharactersInfo`, `Character` (id, name, status as a union of three literals, species, image, episode) and `CharactersResponse`. No fetching yet.
- **Options considered:** Open questions — which character fields to model (only those shown in the list card and details) and which file holds the types. Reading: the live API response at `https://rickandmortyapi.com/api/character?page=2`.
- **Decision & justification:** Types live in `src/types`; `next` / `prev` typed as `string | null` — "next and prev are string | null, because the first page has no previous page and the last page has no next page."
- **Concepts explained:** Shape of the API response — student explained it: "The response has two parts: info and results. results is an array of characters, I need it for the list. info is for pagination: pages is the number of pages, and next and prev show if there is a next or previous page."
- **TODO:** Fetch function for the character list; list loader reading `page` / `search` from the URL; testing strategy; E2E scope & structure.

## 2026-12-20 — Fetch function and the "nothing found" case

- **Did:** Student wrote `getCharacters(page, search)` in `src/api/index.ts`: builds the request URL, throws on `!response.ok`, returns `CharactersResponse`. Then decided how a 404 from the API (no matches, or a page that does not exist) is treated. The 404 handling is not written yet. Lint, type check, format and the unit test pass.
- **Options considered:** Keep 404 as an error handled by `errorElement` vs turn 404 into an empty result inside `getCharacters` vs report 404 separately and let the loader decide. Criteria: what the user sees after a search with no matches and whether the search field stays on screen, whether "no such name" is distinguishable from "server is down", what happens for a non-existent page such as `?page=999`. Reading: `docs/router.md` → data-router links (`errorElement`).
- **Decision & justification:** Empty result on 404 inside `getCharacters` — "I choose option 2: on 404 getCharacters returns an empty result. If the user searches for zzz, the list block shows "Nothing found for zzz". The header and the search field stay, so the user can try another name. Other errors, like 500, still go to errorElement."
- **Concepts explained:** `fetch` does not reject on HTTP error statuses; student traced the no-match case: "It throws an error: "Request failed: 404". When nothing is found, the API returns status 404, so response.ok is false. The function does not return any data."
- **Follow-up (same day):** Student wrapped the search string in `encodeURIComponent` ("encodeURIComponent replaces special symbols like & and = with codes, so the user's text cannot break the URL.") and added the 404 → empty result branch, but placed it after the `!response.ok` throw. In review she traced it herself: "It stops at the throw in the first check, because for 404 response.ok is false. The second check never runs. I will move the 404 check above !response.ok."
- **TODO:** Move the 404 check above the `!response.ok` check; list loader reading `page` / `search` from the URL; testing strategy; E2E scope & structure.

## 2026-12-20 — List loader and list rendering

- **Did:** Student wrote `characterListLoader` (reads `page` and `search` from the request URL, page falls back to 1, calls `getCharacters`), attached it to the pathless list route in `src/router.tsx`, and made `CharacterList` render the character names or `Nothing found for "…"`. Moved the 404 check above `!response.ok`. After review: removed `async` from the loader (oxlint `require-await`) and fixed the smoke test, which had gone red because the route now waits for the loader: `fetch` is stubbed with `vi.stubGlobal` and the test waits with `findByRole`. Tests and lint pass.
- **Options considered:** How to fake the network in unit tests: stub global `fetch` (`vi.stubGlobal`) vs mock the `src/api` module (`vi.mock`) vs intercept at the network level (MSW). Criteria: does the test still exercise `getCharacters` (URL building, 404 handling), how much setup each test needs, how easy it is to simulate a 404 or 500. Reading: `docs/README.md` → Vitest / RTL links.
- **Decision & justification:** Loader and rendering follow "React Router mode" and "URL schema" (2026-12-17). Network mocking in unit tests: Deferred by student — `fetch` is stubbed for now; revisit when working on the testing strategy.
- **Concepts explained:** A route with a `loader` renders only after the loader resolves, so a synchronous `getByRole` sees an empty page; `findByRole` waits. A loader that only returns a promise doesn't need `async`.
- **TODO:** Justify the network-mocking choice during the testing strategy step; `errorElement` for non-404 errors; invalid `page` values such as `?page=-3`; where the component reads `search` from (URL vs loader data); E2E scope & structure.

## 2026-12-20 — Where errors are shown (errorElement)

- **Did:** Student checked what happens on an API error with no `errorElement`: "The user sees the default React Router screen, "Unexpected Application Error!", without the header. No route has an errorElement, so the error replaces the whole page." Then chose where the `errorElement` goes. Not implemented yet.
- **Options considered:** `errorElement` on the root layout route vs on the pathless list route vs on several routes (list now, details later). Criteria: does the header with navigation stay when the list fails; what happens if About or the 404 page fail; should a details failure also remove the list. Reading: `docs/router.md` → data-router links (`errorElement`, error bubbling).
- **Decision & justification:** On the list route now and on the details route later, none on the layout for now — "If the list fails, the header stays and the user can go to another page. If only the details fail, the list should stay, and the message is shown in the details block. I do not need one on the layout now."
- **Concepts explained:** An error bubbles up to the nearest route with an `errorElement`; that route's part of the page is replaced and its parents stay rendered.
- **TODO:** Write the error component and attach it to the list route; `errorElement` on the details route when details loading exists; invalid `page` values such as `?page=-3`; where the component reads `search` from.

## 2026-12-20 — Error component for the list route

- **Did:** Student wrote `src/components/ErrorMessage/ErrorMessage.tsx` (reads the error with `useRouteError`, narrows `unknown` with `instanceof Error`, renders a `role="alert"` block) and attached it as `errorElement` of the list route. Tests, lint and type check pass.
- **Options considered:** What the list block shows on failure: a general message, the technical reason, or both. Reading: `docs/router.md` → `useRouteError`, `errorElement`.
- **Decision & justification:** A message plus a short reason — "The header stays. In the list block the user sees "Could not load the characters. Please try again later." and a short reason, for example "Request failed: 500"."
- **Concepts explained:** `useRouteError()` returns `unknown`, so the value is checked with `instanceof Error` before reading `.message` (no `any`).
- **TODO:** Decide how the component behaves when reused on the details route; `errorElement` on the details route; invalid `page` values such as `?page=-3`; where the component reads `search` from.

## 2026-12-20 — Error message text per route

- **Did:** Student checked whether `ErrorMessage` fits the future details route. Not implemented yet.
- **Options considered:** Open question: what the user sees when details fail but the component's text is about the list.
- **Decision & justification:** Pass the message as a prop — "The text does not fit. The list is loaded, but the message in the details block says that the characters failed. I will pass the text as a prop, so each route has its own message."
- **Concepts explained:** —
- **TODO:** Add a typed `message` prop to `ErrorMessage` and pass the list text from `src/router.tsx`; invalid `page` values such as `?page=-3`; where the component reads `search` from.
- **Follow-up (same day):** Student added `interface ErrorMessageProps { message: string }` and passes the list text from `src/router.tsx`. Tests, lint, type check and format pass; `API_URL` restored after the browser check.

## 2026-12-20 — Invalid page numbers in the URL

- **Did:** Student traced `/?page=-3`: "page will be -3, because -3 is a valid number and || 1 does not change it. The API returns the first page, so the user sees page 1, but the URL says -3. The URL and the screen do not match." Nothing changed in code.
- **Options considered:** Quietly treat it as page 1 (URL unchanged) vs `redirect` from the loader to a URL with a valid `page` (keeping `search`) vs a "page not found" message in the list block. Criteria: does the URL match the screen afterwards, what someone opening a shared bad link sees, Back-button behaviour, which cases the loader can detect itself (negative, fractional, text) and which it learns only from the API (page past the last one). Reading: `docs/router.md` → loaders, `redirect`.
- **Decision & justification:** Deferred by student — commit the current state first and decide when working on the pagination logic.
- **Concepts explained:** `Number(x) || 1` only replaces falsy values (`NaN`, `0`), so negative and fractional numbers pass through.
- **TODO:** Decide and handle invalid `page` values during the pagination step; where the component reads `search` from; testing strategy (including network mocking); `errorElement` on the details route; E2E scope & structure.

## 2026-12-20 — Links from the list to details keep page and search

- **Did:** Student traced a path-only link: "The ?page=2&search=rick part is lost, because the link has only the path. The URL becomes /character/5, the list loader runs again with page 1 and no search. The user sees the first page of all characters on the left, not the search results." Then chose how to carry the query string. Not implemented yet.
- **Options considered:** Whole query from `useLocation().search` in the object form of `to` vs a string built from `useSearchParams()` with `searchParams.toString()`. Criteria: what happens to other URL parameters added later, who adds the leading `?`, whether another hook is needed in the component. Reading: `docs/router.md` → _Hooks_ (`useLocation`, `useSearchParams`), `Link` `to` prop.
- **Decision & justification:** `useSearchParams` — "I choose useSearchParams, because I already use it in this component."
- **Concepts explained:** A link whose `to` holds only a path drops the current query string.
- **TODO:** Make the list items links to `character/:id` with the current query string; check the empty-query case; `Link` vs `NavLink` for the selected character.
- **Follow-up (same day):** Student wrote the links in `CharacterList.tsx` as `<Link to={{ pathname: `/character/${item.id}`, search: query }}>` with `query = searchParams.toString()`. In review the code did not match the plan ("add ? only when the query is not empty"); student checked in the browser and explained: "On / the link is /character/5, and on /?page=2&search=rick it is /character/5?page=2&search=rick. I pass to as an object, so React Router builds the URL itself. It adds ? only when search is not empty, so I do not need my own check." Tests, lint, type check and format pass.

## 2026-12-20 — Highlighting the open character in the list

- **Did:** Student chose how the list marks the character whose details are open. Not implemented yet.
- **Options considered:** Keep `Link` (no highlight) vs `NavLink` (automatic `active` class) vs `Link` plus a manual id comparison with `useParams()`. Criteria: does the user need to see whose details are open, how much code each needs, whether `NavLink` matching looks at the query string. Reading: `docs/router.md` → `NavLink`, `useParams`.
- **Decision & justification:** `NavLink` — "The user should see which character is open on the right. React Router decides which link is active, so I do not compare the id myself. NavLink checks only the path, not the query, so the link stays active on any page and search."
- **Concepts explained:** CSS Modules rename class names, while `NavLink` adds a plain `active` class — student explained the selector `.characterLink:global(.active)`: "CSS Modules renames every class in the file. :global(.active) tells it not to rename active. NavLink adds the plain active class, so without :global the CSS would look for a renamed class, and the style would not apply. characterLink is still renamed, so the style works only inside this component."
- **Follow-up (same day):** Student switched the list links to `NavLink` with `className={styles.characterLink}` and styled the active link via `:global(.active)` (bold). Tests, lint, type check and format pass.
- **TODO:** invalid `page` values (pagination step); testing strategy; `errorElement` on the details route; E2E scope & structure.

## 2026-12-20 — Fields for the list and the details

- **Did:** Student compared the `Character` type with the full response of `/api/character/5` and chose what each view shows. No code changed.
- **Options considered:** Open question: which fields the details block needs and whether `Character` must grow (the API also has `gender`, `origin`, `location`, `type`). Reading: the live response at `https://rickandmortyapi.com/api/character/5`.
- **Decision & justification:** Keep `Character` as is — "In the list I will show only the image and the name. In the details I will show the image, name, status, species and the number of episodes. All these fields are already in Character, so I do not need to change the type."
- **Concepts explained:** —
- **TODO:** Show the image in the list items; fetch function and loader for `character/:id`; what happens for an id that does not exist; loading indicator and close control (Feature 4); `errorElement` on the details route.
- **Follow-up (same day):** Student added the image (64×64) and the name inside each list `NavLink`, styled the list, cards and the details column (sticky, stacks above the list under 700px), and added `src/global.css` (reset of margin/padding and box-sizing, body font and colours, `img` defaults) imported in `src/main.tsx`. Tests, lint, type check and format pass. Image `alt`: student chose `alt=""` — "The image and the name are in the same link, so the name already describes the link. With an empty alt, the screen reader reads the name only once. The image is decorative here."
- **Styles review (same day):** Student called the styles temporary and committed them as they are. Open points to revisit: the global `* { margin: 0; padding: 0 }` reset (About/404 spacing), link colours (no `a { color: inherit }`), the active card marked by bold text only, and `order: -1` on narrow screens (details appear above the list visually but come after it for keyboard and screen readers).

## 2026-12-20 — Details: unknown and invalid ids

- **Did:** Student checked the API: "/character/99999 returns 404 with {"error":"Character not found"}. /character/abc returns 500 with {"error":"Hey! you must provide an id"}". Then chose how the details route treats these cases. Not implemented yet.
- **Options considered:** One generic error for everything in the details `errorElement` vs the loader validating `id` and throwing a 404 response (API 404 mapped to the same), told apart with `isRouteErrorResponse` vs "not found" as a normal result (`null`) shown by the details component, with only real failures in `errorElement`. Criteria: what the user sees on `/character/99999` and `/character/abc` compared with "server is down", whether the list stays, consistency with the empty-search handling, where the "not found" logic lives and how easy it is to test. Reading: `docs/router.md` → loaders, `errorElement`, `isRouteErrorResponse`, throwing responses from loaders.
- **Decision & justification:** One generic error — "I choose option 1. Users open details by clicking a character in the list, so the character exists. If loading fails, it is a server problem, so I show "Something went wrong. Please try again later.""
- **Concepts explained:** The API answers 500 for a non-numeric id, so a 500 status does not always mean the server is broken.
- **Revised (same day):** Asked what someone opening a shared `/character/99999` link would do with "Something went wrong. Please try again later.", the student changed the decision to option 3 — "I choose option 3. "Character not found" is a normal result, not a server error, like "Nothing found" in the list. The loader returns null, and the details block shows "Character not found". The list on the left stays as it is. Real server errors still go to the errorElement of the details route."
- **Invalid ids (same day):** "First the loader checks if the id is a positive integer. If not, it returns null. If yes, it asks the API. The API tells if the character exists: 404 also gives null."
- **TODO:** Fetch function for one character (404 → `null`, other errors throw); details loader with the id check; details component showing the character or "Character not found"; `errorElement` on the details route with its own message; loading indicator and close control; `errorElement` on the details route; loading indicator and close control.
- **Follow-up (same day):** Student wrote `getCharacter(id)` in `src/api/index.ts` (404 → `null`, other non-OK statuses throw), `type CharacterResponse = Character | null`, `characterDetailsLoader` (`Number(params.id)`, returns `null` unless it is an integer ≥ 1), attached the loader and an `errorElement` ("Could not load the character. Please try again later.") to `character/:id`, and made `CharacterDetails` show the image and name or "Character not found". Tests, lint, type check and format pass. Status, species and episode count are not shown yet.
- **Follow-up (same day):** Asked what `Number('0x5')` / `Number('1e1')` give, the student replaced `Number` + `Number.isInteger` with a check of the raw param, `/^[1-9]\d*$/u`, before converting, and removed `CharacterResponse` in favour of `Promise<Character | null>` (fixed the leftover type reference after `tsc` reported it). Explained: "before converting to a number, check that the address has only digits. If there is a letter, the address is wrong, and the user sees "Character not found" right away." and "[1-9] means the first digit is from 1 to 9, not 0. So /character/0 and /character/05 show "Character not found". There is no character 0, and 05 would show character 5 with a different URL, so the URL and the screen would not match."
- **Follow-up (same day):** Student added the details content as a `<dl>` (status, species, episode count) under the image and name, and `CharacterDetails.module.css` (card, image, info grid, dashed "not found" box). Build, tests, lint and format pass.
- **TODO:** Loading indicator and close control (Feature 4); invalid `page` values (pagination step); testing strategy; E2E scope & structure.

## 2026-12-21 — Closing the details

- **Did:** Student defined the target of "close": "The URL should be /?page=2&search=rick. Only character/5 is removed from the path. page and search stay in the query, so the list does not change." Then chose the control. Not implemented yet.
- **Options considered:** `Link` to `{ pathname: '/', search }` vs `<button>` + `useNavigate()` to the same address vs `<button>` + `navigate(-1)`. Criteria: where a user who opened a shared link in a new tab ends up, what Back does after closing, whether closing is navigation or an on-page action (screen readers, middle-click / Ctrl-click), consistency with how the list links carry the query. Reading: `docs/router.md` → `Link`, `useNavigate`.
- **Decision & justification:** `Link` — "Closing the details changes the URL: /character/5?page=2&search=rick becomes /?page=2&search=rick. It is a navigation to another address, so a link fits. I do not use navigate(-1), because if the user opened the link directly or clicked several characters, it does not close the details."
- **Concepts explained:** —
- **Follow-up (2026-12-21):** Student added a `×` close `Link` to the details card (`to={{ pathname: '/', search: query }}`, `aria-label="Close details"`, round button style). First version used `URLSearchParams.toString()` (the class itself, so the link got the function's source text as the query); after review the student switched to `useSearchParams()` + `searchParams.toString()`. Build, tests, lint and format pass.
- **Follow-up (2026-12-21):** Student moved the found / not-found condition inside the `<article>` so one close `Link` serves both states (placed after the content in the markup). Build, tests, lint and format pass.
- **TODO:** loading indicator for details; pagination controls and the invalid-`page` decision (FAQ: `page` always in the URL, e.g. `?page=1`); search; testing strategy; E2E; deploy with SPA fallback.

## 2026-12-21 — Loading indicator for details

- **Did:** Student checked details loading on Slow 3G: the old details stay on screen while the new ones load, and nothing shows that loading is in progress. Then chose how to show it. Not implemented yet.
- **Options considered:** `useNavigation()` (`state === 'loading'` + `navigation.location`) while the loader blocks the transition vs returning an un-awaited promise from the loader and rendering it with `<Suspense>` / `<Await>` (URL changes at once, fallback in the details block). Criteria: when the URL and the `NavLink` highlight change, how to show the indicator only for details navigations (not page changes), where the indicator lives (around `Outlet` in `CharacterList` or in the details) and what happens on the first click from the index hint, how the `null` / "Character not found" check changes, testability. Reading: `docs/router.md` → `useNavigation`, pending UI / `Await`.
- **Decision & justification:** `useNavigation()` — "I choose option 1. It needs less new code, and the spinner can stay on top of the old character. I show it only when the navigation goes to /character/."
- **Concepts explained:** In data mode the router runs the next route's loaders first and switches the screen only after they resolve, so the previous UI stays visible meanwhile.
- **Where it is rendered (same day):** "The old content stays in the Outlet: the hint. CharacterDetails is not rendered until the loader finishes, so a spinner inside it would never be visible. The spinner must be in CharacterList, around the Outlet, because the list is always on the screen."
- **Follow-up (same day):** Student implemented `isLoadingDetails` in `CharacterList` (`navigation.state === 'loading' && navigation.location?.pathname.startsWith('/character/') === true`) and an overlay over the details column: a CSS `@keyframes` spinner (`aria-hidden`) plus visible "Loading character…" text; the details column on narrow screens became `position: relative` so the overlay fits it. Build, tests, lint and format pass.
- **Screen-reader announcement:** Deferred by student — not required by the task; revisit when writing tests for the loading indicator.
- **TODO:** Announce the loading text to screen readers (deferred); pagination; search; testing strategy; E2E; deploy.

## 2026-12-21 — Pagination data and invalid page values

- **Did:** Student identified the pagination data: "I take the number of pages from info.pages in the loader data. There is a next page if info.next is not null, and a previous page if info.prev is not null. The current page number I take from the URL." Then made the decision deferred on 2026-12-20 ("Invalid page numbers in the URL"). Not implemented yet.
- **Options considered:** Quietly treat it as page 1 (URL unchanged) vs `redirect` from the loader to a URL with a valid `page` (keeping `search`) vs a "page not found" message in the list block. Criteria: the FAQ rule that `page` is always in the URL (also on `/` and `/?search=rick`), URL matching the screen, Back-button behaviour after a redirect, cases the loader sees itself (`abc`, `-3`, missing) vs cases it learns from the API (`999` → 404 → empty result). Reading: `docs/router.md` → loaders, `redirect`.
- **Decision & justification:** Redirect — "I choose option 2. If page is invalid (missing, less than 1, or not a whole number) or the page does not exist, like 999, the loader redirects to ?page=1 and keeps the search. If page 1 has no results, there is no redirect: the list shows "Nothing found". I redirect only when the page is greater than 1, otherwise it would redirect forever."
- **Concepts explained:** —
- **Redirect target with details open (same day):** "It should redirect to /character/5?page=1&search=rick. The user wanted to open character 5, only the page number was wrong, so the details should stay open. The loader takes the current path from new URL(request.url).pathname, changes only page with url.searchParams.set('page', '1'), and keeps the search."
- **Follow-up (same day):** Student implemented it in `characterListLoader`: a helper `redirectToFirstPage(url): never` sets `page=1` and throws `redirect(url.pathname + url.search)`; the raw `page` param is checked with `/^[1-9]\d*$/u` (same rule as the details id) before the request, and after `await getCharacters` an empty result with `page > 1` also redirects. The loader is `async` again (it now awaits). Build, tests, lint and format pass.
- **Concepts explained:** Student explained the helper: "throw stops the whole loader, and the router catches the redirect, changes the URL and runs the loader again. With return, the loader could return either data or a redirect, so the type in useLoaderData would be mixed, and the component expects only data. I write never myself to tell TypeScript that this function never finishes normally, because of throw. the code after redirectToFirstPage(url) does not run in that branch. So after the check pageParam is a string, not string | null". Coach added: `Number()` accepts any value, so `Number(null)` would compile too (and give `0`); the real gain from `never` is that `pageParam` is narrowed to `string` after the check.
- **TODO:** pagination controls; search; testing strategy; E2E; deploy.

## 2026-12-21 — Pagination controls

- **Did:** Student chose the element for Prev / Next. Not implemented yet.
- **Options considered:** `Link` to the address with the new `page` vs `<button>` + `setSearchParams` vs `<button>` + `useNavigate()`. Criteria: navigation vs on-page action (new tab, middle-click), whether `character/5` stays in the path (URL schema: changing the page closes the details), how to show that Prev is unavailable on page 1, consistency with the list links and the close link. Reading: `docs/router.md` → `Link`, `useSearchParams`, `useNavigate`.
- **Decision & justification:** `Link` — "Changing the page is a navigation to a new URL, and a link can be opened in a new tab. The link goes to pathname: '/' with the current query and a new page, so the details close and the search stays. It works like my links to characters and the close link. On the first and last page I show a disabled <button> instead of the link."
- **Concepts explained:** —
- **Building the page URL (same day):** "set changes the shared searchParams, not a copy. Then query for the character links gets the wrong page, and Prev and Next built from the same object can get the same page. So for each pagination link I make a copy with new URLSearchParams(searchParams), change page in the copy and use it only for that link." Coach added: `toString()` makes a string snapshot, so the result depends on the order of the lines — the deeper problem is mutating an object a hook returned, during render.
- **Follow-up (same day):** Student wrote `src/components/Pagination/Pagination.tsx` (typed `info: CharactersInfo` prop; current page from the URL; `pageQuery(page)` copies `searchParams` with `new URLSearchParams(...)` and sets `page`; Prev / Next are `Link`s to `{ pathname: '/', search }` or disabled `<button>`s when `info.prev` / `info.next` is `null`; "Page X of Y") and rendered it above the list in `CharacterList`. `Pagination.module.css` is empty so far. Build, tests, lint and format pass.
- **Nothing found (same day):** Student renders `Pagination` only when there are results — "there is nothing to paginate and "Page 1 of 0" was confusing."
- **TODO:** Pagination styles (`Pagination.module.css` is empty); optional `aria-label` on the pagination `<nav>`; pagination visible only after data loads; search; testing strategy; E2E; deploy.

## 2026-12-21 — Search form

- **Did:** Student chose how the search field updates the URL. Not implemented yet.
- **Options considered:** React Router `<Form method="get">` vs a plain `<form>` with `onSubmit` + `setSearchParams` / `useNavigate()` vs search-as-you-type (`onChange` + `setSearchParams`). Criteria: how each resets `page` to 1 and closes the details (URL schema), how many API requests typing "rick" sends, whether the field matches `?search=` after reload and Back, amount of code. Reading: `docs/router.md` → `Form`, `useSearchParams`.
- **Decision & justification:** `<Form method="get" action="/">` — "The search starts only when the user presses Enter or the Search button, so typing "rick" sends one request, not one per letter. The form builds the URL by itself: action="/" closes the details, and a hidden field page=1 resets the page. The input gets defaultValue from search in the URL, so after a reload the field matches the URL and the list. With a normal form or setSearchParams I would need to write more code by hand."
- **Concepts explained:** —
- **Back / Forward (same day):** "The field will still show "morty". defaultValue is used only once, when the input is created, and the form component is not recreated on this navigation. So the field and the URL do not match. I add key={search}: when the search in the URL changes, React creates a new input with the new defaultValue"
- **Follow-up (same day):** Student wrote `src/components/SearchForm/SearchForm.tsx` (`<Form method="get" action="/">`, labelled `type="search"` input with `name="search"`, `defaultValue` and `key` from `searchParams.get('search') ?? ''`, hidden `page=1`, submit button) with its CSS module, and placed it in the header in `Layout`, so it is available on every page and always leads to the list. Build, tests, lint and format pass.
- **Empty search (same day):** "On empty search the URL is /?search=&page=1, but the link "List" goes to /?page=1. The same screen has two URLs. I will remove the empty search in the loader: if search is empty, the loader deletes it and redirects, like it does for an invalid page."
- **Follow-up (same day):** Student restructured `characterListLoader` to fix everything in one redirect: invalid / missing `page` → `page=1`; `search` is trimmed, and an empty one is deleted; if `url.search` differs from the original, one `redirect`. The "page past the last one" check after the API call is unchanged. Build, tests, lint and format pass.
- **`%20` in shared links (same day):** Coach showed that `?search=rick%20sanchez` caused one extra redirect, because `set()` re-serializes the query with `+`. Student: "There was one extra redirect, nothing broke. Now set is called only if the search really changed after trim. So rick%20sanchez stays as it is, without a redirect." The search cleanup moved to `src/components/CharacterList/cleanSearchParam.ts`. Build, tests, lint and format pass.
- **TODO:** testing strategy; E2E; deploy.

## 2026-12-21 — Order of the remaining work

- **Did:** All functional features (1–7) are committed. Student planned the rest: simple visual polish first, then a pull request so it is not forgotten, then unit and E2E tests, then deploy.
- **Options considered:** Testing strategy (what goes to Vitest/RTL vs Playwright, how the network is mocked) was offered as the next step. Reading: `docs/README.md` → Vitest / RTL / Playwright.
- **Decision & justification:** Testing strategy: Deferred by student — styles and the PR come first; revisit right after the PR is opened.
- **Concepts explained:** —
- **TODO:** Styles (global reset, link colours, active card, `order: -1` on narrow screens, empty `Pagination.module.css`); PR from `routing_UlyanaKucherenko` into `routing`; unit tests (coverage thresholds 80% statements/lines); E2E; deploy with SPA fallback and the link in the PR.

## 2026-12-21 — Visual polish

- **Did:** Student restyled the app: a dark theme with CSS variables in `src/global.css` (colours, status colours, radius, gap), a global `:focus-visible` outline, `ul` / `a` resets; header with logo, nav ("Characters", "About") and the search form; list cards with an accent outline on the active card; details card with a coloured status dot (`styles[character.status]` maps the `'Alive' | 'Dead' | 'unknown'` union to `.Alive` / `.Dead` / `.unknown`); styled pagination, empty state and About card (`About.module.css`). The loading overlay keeps its visible "Loading character…" text (an intermediate version hid it with `aria-hidden`; after review the student removed `aria-hidden` and the unused `.visuallyHidden` class). Build, tests, lint and format pass.
- **Options considered:** — (no design decision; resolves the style points left open on 2026-12-20).
- **Decision & justification:** No decision point in this step — visual styling only; behaviour follows the decisions logged earlier.
- **Concepts explained:** —
- **TODO:** Announce the loading text with `role="status"` — Deferred by student until the tests: "I will come back to announcing it with role="status" when I write tests."; PR into `routing`; testing strategy; unit tests; E2E; deploy.

## 2026-12-21 — Pull request opened

- **Did:** Student pushed the branch and opened PR #2 (`routing_UlyanaKucherenko` → `routing`, head `1a92015`). The PR is not a draft; the description is still the template (screenshot, deployment link, date and the score checklist are empty).
- **Options considered:** —
- **Decision & justification:** No decision point in this step — follows "Order of the remaining work" (2026-12-21).
- **Concepts explained:** Pushing without `-u` leaves the local branch without an upstream; `git branch --set-upstream-to=origin/routing_UlyanaKucherenko` links it.
- **TODO:** Fill the PR description (score checklist, screenshot, deployment link, date) or mark it as a draft until done; testing strategy; unit tests; E2E; deploy.

## 2026-12-21 — Unit tests: what to test first

- **Did:** Student chose the first unit tests (Vitest + RTL). Not written yet.
- **Options considered:** Pure functions (`cleanSearchParam`, API functions) vs loaders (redirects, id check) vs components in isolation (`Pagination`, `SearchForm`, `CharacterDetails`) vs whole routes through `createMemoryRouter(routes)`. Criteria: what is fastest to check without rendering, what checks user-visible behaviour, what only E2E can check (real build, real browser, reload), what adds the most coverage. Reading: `docs/README.md` → Vitest / RTL.
- **Decision & justification:** Four behaviour tests through the router —
  - "Menu: "About" opens the About page, "Characters" opens the list. This is the main thing in a routing app."
  - "Search: if nothing is found, the list shows "Nothing found". This checks the 404 from the API, which I handle on my own."
  - "Pagination: on the first page "Prev" is disabled, and "Next" goes to page 2. The task asks to test pagination."
  - "Details: /character/1 shows the character, and /character/abc shows "Character not found". The task asks to test the detail view."
- **Concepts explained:** —
- **Network mocking (resolves the deferral of 2026-12-20):** Options: stub `fetch` with per-test / per-URL answers vs `vi.mock` of `src/api` vs MSW. Criteria: whether the own 404 handling in `getCharacters` runs, setup per test, new dependency, readability of what the "server" returned. Student chose stubbing `fetch` — "Then my own code in getCharacters still runs, including the 404 check, so the test really checks it. Each test sets its own server answer at the start, so it is easy to see what the "server" returned. No new dependency is needed."
- **TODO:** Write the four tests; check coverage with `pnpm coverage`.

## 2026-12-21 — Unit tests written

- **Did:** Student moved the smoke test to `src/test/` and wrote 7 router-level tests in three files (`router.test.tsx`: header, menu → About, menu → Characters, search with no results; `pagination.test.tsx`: Prev disabled, Next → page 2; `characterDetails.test.tsx`: `/character/1` shows the character, `/character/abc` shows "Character not found"). Shared helpers in `src/test/utils.tsx`: `renderAt(path)` with `createMemoryRouter(routes)`, `setupMockServer()` stubbing `fetch` in `beforeEach` and restoring it in `afterEach`. All green; coverage 85.6 % statements / 82.1 % branches / 86.4 % functions / 85.2 % lines (thresholds met). Lint, types, format clean.
- **Options considered:** For the details test: answer `fetch` by call order (`mockResolvedValueOnce`) vs by URL.
- **Decision & justification:** By URL — "On /character/1 both loaders run, because the details route is inside the list route. So fetch is called for the list and for /character/1, and the order is not fixed. Without page there is also a redirect, so it can be called more times. That is why my mock answers by URL, not by the order of calls."
- **Revised:** The earlier plan was a separate server answer set in each test; the student replaced it with one shared mock that answers by URL (list page 1, page 2, character 1, 404 for `name=abc`). Tests open `/character/1?page=1` to skip the page redirect.
- **Concepts explained:** Nested route loaders run in parallel on one navigation; a redirect starts a new navigation and new loader calls.
- **Follow-up (error path):** Student plans to override `fetch` inside one test with a mock that always returns 500 — "After the test, all mocks are removed, and the next test gets the normal mock again. So only this test has a broken server."
- **Follow-up (error tests written):** `src/test/errors.test.tsx` — a server returning 500 shows the `alert` with "Could not load the characters" and "Request failed: 500" while the header stays; an unknown address shows "Page not found" with the header. 9 tests green; coverage 91.1 % statements / 85.7 % branches / 95.5 % functions / 90.9 % lines. One lint warning: the regex in the error test has no `u` flag.
- **TODO:** Add the `u` flag to the regex in `errors.test.tsx`; `role="status"` on the loading indicator (deferred); commit the tests; E2E scope and structure.

## 2026-12-21 — Announcing the loading state

- **Did:** Student added an always-present, visually hidden `<output>` (implicit role `status`) next to the details `Outlet` in `CharacterList`; its text becomes "Loading character…" while the details loader runs. Added a `.visuallyHidden` class. The visible spinner overlay is unchanged.
- **Options considered:** Leave the indicator as plain visible text vs make it a `role="status"` live region. Criteria: whether a screen-reader user learns that something happens after clicking a character, finding the indicator in tests by role, how much code changes.
- **Decision & justification:** Live region (resolves the deferral of 2026-12-21, "Visual polish") — "A user with a screen reader should know that the details are loading. I use <output>, which has the status role, it is always on the page and visually hidden, and only its text changes to "Loading character…""
- **Concepts explained:** A live region announces changes only if it already exists in the page before its text changes; `<output>` has the implicit role `status` (polite announcements).
- **Follow-up (duplicate text):** Student found that the text would be read twice and `getByText` would throw on two matches — "I add aria-hidden="true" to the overlay, because it is only visual. In tests I use getByRole('status')."
- **Concepts explained (follow-up):** `aria-hidden` removes an element from the accessibility tree, so `*ByRole` queries skip it, but `*ByText` queries still see it.
- **Follow-up (done):** Overlay has `aria-hidden="true"`; regex in `errors.test.tsx` has the `u` flag. 9 tests green, coverage 91.1 % / 84.5 % / 95.5 % / 90.9 %; lint, types, format and build clean.
- **TODO:** Loading-state test through `getByRole('status')` not written (optional); commit the tests and the live region; E2E scope and structure.

## 2026-12-21 — Deploy to Netlify

- **Did:** Student deployed the app to https://routing-spa-ruck-morty.netlify.app (build hash matches the local build of `e3b167e`). `/?page=1` returns the app. Direct visits to nested URLs (`/character/5?page=2&search=rick`, `/about`, `/some/unknown`) return Netlify's own 404 page — no SPA fallback to `index.html` is configured yet.
- **Options considered:** SPA fallback for Netlify: a `_redirects` file in `public/` (copied into `dist/` by Vite) vs a `netlify.toml` in the repo root with a `[[redirects]]` rule. Criteria: where the hosting config lives, whether it also holds build settings, whether it is copied with the build. Reading: Netlify docs → "Redirects and rewrites" (SPA rewrite with status 200).
- **Decision & justification:** `public/_redirects` — "It is the simplest way, and Vite copies it to dist. The build settings stay in the Netlify interface."
- **Concepts explained:** Client-side routes exist only in the browser; the server has a file only for `/`, so a reload on a nested URL asks the server for a file that does not exist. A rewrite with status 200 serves `index.html` for every path and lets React Router pick the route; the app's own 404 page then handles unknown paths.
- **Follow-up:** Student added `public/_redirects` (`/*  /index.html  200`); `pnpm build` copies it into `dist/`. Not committed or redeployed yet — the live site still returns Netlify's 404 on nested URLs.
- **Follow-up (deployed):** Committed in `87eeedf` and redeployed. Direct visits to `/character/5?page=2&search=rick`, `/about` and `/some/unknown` now return 200 with the app. Student explained why the rule uses 200 and not a redirect — "The address bar would show /index.html, and character/5?page=2 would be lost. React Router would get /index.html, which matches no route, so it would show my 404 page. With 200 the URL stays /character/5?page=2, and React Router opens the list on page 2 with character 5."
- **TODO:** Add the deploy link to the PR description; E2E scope and structure.

## 2026-12-21 — E2E scope

- **Did:** Student chose the E2E journeys (Playwright, against `pnpm build && pnpm preview`). Not written yet.
- **Options considered:** Journeys from the task (paginate, open/close details, search, 404) plus browser-only checks. Criteria: what jsdom unit tests cannot check (real address bar, reload / direct visit, back/forward, real API, real CSS), what is already covered by unit tests, how much a test depends on the live API. Reading: `docs/README.md` → Playwright (Getting started → Writing tests).
- **Decision & justification:** Four journeys, each focused on what only a real browser shows —
  - "Pagination: I check that the URL in the address bar becomes ?page=2."
  - "Details: I check that the URL changes to /character/… after the click, and back to /?page=… with the same page after closing."
  - "Search: I check that the URL becomes ?search=rick&page=1 after Enter, and that after a reload the field still shows "rick"."
  - "404: I open an unknown URL directly from the server and check that the built app shows my own 404 page with the header."
- **Concepts explained:** —
- **TODO:** Spec structure (page-object helper vs inline locators); real API vs `page.route` mocking; also assert the visible page ("Page 2 of …") next to the URL, since the task requires the URL and the screen to match.

## 2026-12-21 — E2E structure

- **Did:** No code yet.
- **Options considered:** Locators inline in each test vs a page-object helper in `e2e/`. Criteria: how many locators repeat across the four tests, how many places change if a button text changes, readability of a test without opening another file, total code for four small tests. Reading: Playwright docs → Page object models, Writing tests → Locators.
- **Decision & justification:** Inline locators first — "I have not written any E2E tests yet, so I do not know how much will repeat. I will start with locators inside the tests, and if the same locators repeat in several tests, I will move them to a page object later."
- **Concepts explained:** —
- **Network in E2E:** Options: real Rick & Morty API vs intercepting requests with `page.route`. Criteria: flakiness when the API is slow, down or rate-limited, or its data changes; what the E2E test should prove; how many answers to prepare; which data the assertions rely on. Reading: Playwright docs → Mock APIs. Student chose `page.route` — "The real API sometimes fails with many requests, and my tests would fail without a bug in my code."
- **TODO:** Write the four specs (replace the template `e2e/example.spec.ts`, which expects a "character catalog" heading); after that, look at repeated locators and decide whether to extract a page object.

## 2026-12-21 — E2E tests written

- **Did:** Student replaced the template spec with four specs in `e2e/`: `pagination.spec.ts` (Next → URL `page=2`, "Page 2 of 2", Morty visible), `details.spec.ts` (click Rick → `/character/1?page=1` and heading; Close → no `character` in URL, `page=1` kept, heading hidden), `search.spec.ts` (fill + Enter → `search=rick` in URL; reload → field still "rick"), `not-found.spec.ts` (`/some/unknown` shows "Page not found"). `e2e/utils.ts` holds `mockApi(page)` with `page.route('**/api/character**')` answering by URL, mock data typed with `Character` / `CharactersResponse`. `pnpm exec playwright test`: 4 passed against `pnpm build && pnpm preview`. Lint and format clean.
- **Options considered:** Avatar requests caught by the `**/api/character**` pattern.
- **Decision & justification:** Mock characters do not point at API avatars — "Image URLs also contain /api/character, so the route would catch them and answer with JSON instead of an image. In my mock data the characters have an empty image, so the browser does not request avatars from the API at all." (The mock `image` is `'src image'`, a relative URL to the preview server, not empty — the conclusion still holds.)
- **Concepts explained:** `tsc -b` covers only `src` and the Vite/Vitest configs, and Playwright strips types without checking them, so `e2e/` is not type-checked by any script (a trial check of `e2e/` passed; `playwright.config.ts` would need Node types).
- **Follow-up (fixes):** Search spec now also checks `page=1`; 404 spec checks the "RICK & MORTY" header; mock `image` is `''`; `e2e` added to `tsconfig.json` `include`, so `tsc -b` now type-checks the specs. 4 E2E and 9 unit tests green; lint, types, format and build clean.
- **Follow-up (search reset):** Student: "No, it would not fail, because the test started on page 1. Now it starts on page 2 and checks that search goes back to page 1." Spec renamed to "resets the page on search and keeps the search after reload"; all 4 E2E green.
- **Concepts explained (correction by the coach):** The coach's question implied that removing the hidden `page=1` field would make the new test fail. It would not: a GET form replaces the whole query string, so `page=2` is dropped, and the list loader then adds `page=1` with a redirect. The test checks the user-visible behaviour (search on page 2 → page 1), not which line produces it; the hidden field only saves one redirect.
- **Page object (resolves the revisit of "E2E structure"):** Kept inline locators — "Only the API mock repeats, and it is already in e2e/utils.ts. Each locator is used in one test only, so a page object would not save anything. I keep the locators in the tests, so each test is easy to read."
- **TODO:** Commit and push the E2E tests; add the deploy link and the checklist to the PR description.

## 2026-12-21 — Final check and decision reconciliation

- **Did:** Student committed the E2E tests (`0ac976e`) and filled in the PR #2 description (task link, screenshot, deployment link, date, score 100/100 with every requirement checked, penalties listed unchecked). Final run: 9 unit tests green, coverage 91.1 % statements / 84.5 % branches / 95.5 % functions / 90.9 % lines; 4 Playwright specs green against the built app; lint, types, format clean; the deployed site serves nested URLs directly (`/character/5?page=2`, `/about` → 200).
- **Options considered:** —
- **Decision & justification:** No decision point in this step — final verification only.
- **Concepts explained:** —
- **Reconciliation of the task's decision points:** router choice, data vs declarative mode, URL schema, unit testing strategy (what to test, network mocking), E2E scope, E2E structure (inline locators, page object revisited and not needed), E2E network (`page.route`) — all decided and justified by the student in the entries above. The earlier "Unresolved" testing-strategy mark (2026-12-20) and the "Deferred" invalid-page decision (2026-12-20) were resolved in later entries.
- **TODO:** Feature 8 and Feature 9 headings in the PR show "10 points" / "15 points" instead of the "x/y points" form used for the other features; commit this log entry.
