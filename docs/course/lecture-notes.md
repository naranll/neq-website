# Advanced Web Development — lecture notes and project decisions

All nine attached lecture decks were reviewed. Page numbers refer to PDF pages, starting at 1. Both filenames marked Week 7 have title slides identifying them as **Week 8, Parts 1 and 2**. The Week 9 attachment ends at PDF page 39.

**Project direction.** Build a Mongolian-first machinery catalog for farm buyers and a consultation path for new agricultural businesses. Start with one equipment detail page and one shared inquiry flow. This assumes equipment inquiries are the company's first priority. Confirm that assumption and the company's preferred contact destination before launch.

## Week 1 — UI/UX engineering · 13 pages

- **Five lenses** (pp. 2–8, 12) — product goal, audiences, user journey, information load, and cognitive load. Define an outcome in the user's language. Ask what each audience knows and needs at each point. Group information by decision and explain system rules in plain language.
- **Common screens** (pp. 9–11) — put actionable information high in the hierarchy, choose filters around decisions, and make confirmation explain what will happen. The lab (p. 13) asks for an audit, task-flow redesign, 3–5 screens, and validation based on completion, time on task, and errors.
- **Use** — map “find a relevant machine → check essential specs → request a quote.” Give new businesses a separate consultation entry point. Surface machine category and essential approved specs early, then show detailed specifications on the product page. At submission, show the selected product and which contact channel the buyer provided. Watch someone unfamiliar with the site attempt each journey.

## Week 2 — design system and CSS · 31 pages

- **L0–L3** (pp. 2–15) — start with a visible CSS problem, scope selectors to their component, manage specificity, and put cascade precedence in one place with layers.
- **L4–L8** (pp. 16–31) — name CSS custom properties by semantic role, swap theme values through tokens, use container queries where a reusable component needs to respond to its own available width, distinguish variants from states, and opt into variants explicitly so a card still works when moved.
- **Use** — handwrite tokens for surface, text, primary action, focus, error, and spacing. Test a deep green with warm neutral surfaces and a restrained accent as a starting direction, using a Cyrillic-capable typeface and contrast-checked text. Give the product card one narrow and one wide layout if reused in different slots. Verify the primary quote action and every focus, disabled, error and success state. One theme is sufficient.

## Week 3 — rendering, performance and animation · 44 pages

- **Render costs** (pp. 3–16) — trace style, layout, paint, raster and compositing. Reserve image space. Interleaving DOM writes and layout reads can force recalculation. Batch necessary reads/writes or let CSS handle layout. A requestAnimationFrame callback can still do expensive work.
- **Animation and scale** (pp. 17–35) — test transform-based motion, inspect paint costs, use layer hints selectively, and watch for containment clipping. Content visibility, scroll timelines and view transitions are options when they solve observed problems. Preserve behavior for reduced motion and when an enhancement is unavailable.
- **Use** — reserve dimensions for machinery photos and the viewer poster. Optimize real photos at responsive sizes and compare bytes and visible detail. Load the 3D assets on request. If approved footage is available, use a poster and click-to-play compressed video. Capture a mobile-throttled Network and Performance comparison. Record the device, input, and metric with each number (pp. 36–42). Media encoding is a project requirement applied alongside the lecture's rendering methods.

## Week 4 — Web Components and UI libraries · 41 pages

- **Public contracts** (pp. 5–19) — custom elements, lifecycle callbacks, Shadow DOM and theming. Use attributes for serialized options, properties for objects, and documented events for output. Boolean attributes depend on presence. Set event propagation deliberately when events cross the shadow boundary.
- **Updates and composition** (pp. 20–39) — retain DOM identity to preserve focus and typed values, clean up listeners and subscriptions, batch updates if needed, and compose with slots. The lecture covers native forms, form-associated custom elements, and dialogs. It also discusses safe text rendering and limits of encapsulation.
- **Use** — build one reusable equipment card as a Web Component. Define its input and optional selection event, and patch its visible content while keeping the existing link or button node. Keep critical links and specs available as HTML before enhancement and keep the inquiry form native. Show the card in two contexts with the same public contract.

## Week 5 — handwritten JavaScript framework · 44 pages

- **Foundations** (pp. 1–19) — ES modules, a small DOM helper, component state, positional hooks, and effect cleanup. Whole-subtree redraws are easy to teach but can destroy focus and selection.
- **Update strategies** (pp. 20–34) — the lecture implements a tiny virtual DOM, explains its limits, then teaches signals, effects, derived values, batching, and custom-element integration. MiniFrame defaults to signals for fine-grained updates.
- **App shell** (pp. 35–42) — route table, dynamic route matching, shared state and progressive framework construction.
- **Use** — build a handwritten TypeScript signal and an effect or subscription that returns a cleanup function. Use them to update the catalog's result count and empty state while keeping the filter controls mounted. Keep real URL links for important pages. A client-side route matcher is an extension if the teacher requires it. A full virtual DOM or hook system is unnecessary for this design unless the rubric specifies it.

## Week 6 — JavaScript runtime and app state · 63 pages

- **Timing and correctness** (pp. 5–27) — event loop, tasks and microtasks, batching vs yielding, latest-intent IDs, stale results, and AbortController. Debouncing reduces calls. A request ID prevents an older result, error, or cleanup from overwriting current state.
- **State and resources** (pp. 28–60) — explicit status, pure transitions and separate effects, concurrency limits, partial failure, bounded retries, streams and backpressure, cache limits, and lifecycle cleanup.
- **Use** — model form submission with one status such as idle, submitting, success or error. Preserve values after failure and block an accidental second click while pending. A small catalog can filter locally. Add a latest-intent guard and cancellation when a real asynchronous search or replaceable viewer request exists, and deliberately complete requests out of order in a test. Avoid automatic retries of inquiry writes unless duplicate handling is designed.

## Week 8 Part 1 — browser Web Workers · 47 pages

- **Boundary and data** (pp. 4–22) — async syntax does not move CPU work off the main thread. Dedicated Workers communicate through messages and have no DOM access. Specify operation and request IDs, reject stale results, and distinguish structured cloning from transferring an ArrayBuffer. A transfer moves ownership. The lecture also introduces shared memory.
- **Lifecycle and measurement** (pp. 23–39) — reuse and terminate a Worker intentionally, design cooperative cancellation when needed, handle failures, and compare responsiveness and end-to-end time under the same workload. The deck distinguishes Dedicated, Shared and Service Workers. The lab (pp. 40–46) builds and measures a Dedicated Worker incrementally.
- **Decision** — Cloudflare Worker handles server HTTP. Browser Dedicated Worker is an optional client-side experiment for genuinely heavy model preprocessing or a required lab demonstration. Keep small hotspot calculations in the page by default. If the teacher requires both, prototype one compute job separately, compare identical inputs, and make the measured result part of the defense.

## Week 8 Part 2 — WebAssembly · 45 pages

- **Machine model** (pp. 4–26) — compilation target, host/guest boundary, Module and Instance, WAT signatures and stack execution, imports and exports, structured control flow, linear memory, and tables.
- **Toolchains and loading** (pp. 7, 27–43) — the deck lists WAT, Rust, C/C++ and AssemblyScript. The exercises emphasize WAT, WABT, the JavaScript API, streaming loading and a byte-buffer fallback, then Rust with wasm-bindgen and wasm-pack. AssemblyScript is explicitly listed on PDF page 7 as a TypeScript-like route to Wasm.
- **Use** — start with a TypeScript reference for a small numeric part of the interactive viewer, then compile an AssemblyScript implementation for the same calculation. Candidate task is projecting model coordinates into screen space to anchor visible hotspots. If a rendering library already does that work, deliberately choose a numerical operation your viewer actually calls. Verify results within a stated tolerance and demonstrate the plain TypeScript fallback if loading fails. A Wasm demo proves integration. A speed claim requires measurement. Confirm the teacher accepts AssemblyScript for the graded requirement.

## Week 9 — Cloudflare Pages, Worker API, D1 and R2 · 39 pages

- **Project structure** (pp. 2–27) — the café case study has a Pages site and independently deployed Worker API. It explains npm workspaces, package scripts and lockfiles, Wrangler configuration, API origins, CORS and browser preflight, and local development with two processes.
- **Storage** (pp. 28–38) — D1 holds durable, queryable order records, written with validation and prepared statements. R2 holds image bytes while D1 holds keys or metadata. The Worker owns bindings. KV and Durable Objects appear in the roadmap and references (pp. 7, 39), with the supplied walkthrough stopping after R2.
- **Use** — start with one Cloudflare Worker deployment with Static Assets and same-origin API routes. Keep presentation, validation and inquiry delivery in separate code layers within that deployment. Use the split Pages plus Worker arrangement if course grading specifically calls for it. Treat D1 as useful if inquiry persistence is required and someone has a workflow to receive and manage those inquiries. Use R2 if a real media-management workflow requires separate object storage. Start with a few approved, optimized images in the static assets directory.

## Decisions to carry into the master prompt

| Priority | Decision | Acceptance evidence |
|---|---|---|
| First milestone | One handwritten page and a Worker health route, locally | Open the homepage and the JSON health endpoint through the same Wrangler server |
| First usable site | Catalog, one real product page, quote and consultation paths | A phone user finds a machine and opens the inquiry with its product selected |
| Handwritten frontend | One documented Web Component, semantic CSS tokens, and a small signals runtime | Show an isolated state update, focus retention, and disposal of the subscription |
| Advanced graphics | Load one 3D machinery explainer on request with accessible hotspots and static alternative | Keyboard and pointer both work, and essential information is readable when the viewer is unavailable |
| Wasm | One real numeric calculation with AssemblyScript and a TypeScript fallback | Show the module loading, test fixed inputs, then deliberately trigger the fallback |
| Backend | Same-origin Cloudflare Worker and one approved inquiry destination | Check a synthetic valid and invalid submission, failure status, and delivery to the destination |
| Optimization | Record image/video transfer sizes and check layout stability and device performance | Keep before/after DevTools captures and name the conditions |

Keep the 80% handwriting constraint from the original brief. Own the framework, components, state, Worker logic, and Wasm arithmetic. Use AI for explanation and review and record the assistance. Ask the teacher how authorship is counted and whether a browser Worker or the Week 9 split is explicitly required.

## Start from the Wrangler install

Your original command installs the CLI. If the project already has a package.json, Cloudflare recommends placing Wrangler in devDependencies with the following command. If there is no package.json, run npm init -y from your project folder first. Keep the generated lockfile.

~~~powershell
npm install -D wrangler@latest
npx wrangler --version
~~~

Handwrite a small wrangler.jsonc with the project name and compatibility date, an assets directory such as public, and a TypeScript Worker entry point such as src/worker.ts. Create public/index.html and have the Worker respond to GET /api/health with JSON. Run npx wrangler dev and open both routes at the local URL it prints. This is a manual setup path for your installed CLI. A second scaffold is unnecessary. Start with sample content while you obtain approved business facts and media.

- [Wrangler install and version check](https://developers.cloudflare.com/workers/wrangler/install-and-update/)
- [Wrangler configuration](https://developers.cloudflare.com/workers/wrangler/configuration/)
- [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)
