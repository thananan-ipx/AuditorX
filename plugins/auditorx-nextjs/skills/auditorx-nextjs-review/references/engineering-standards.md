# Next.js App Router engineering standards

Use the relevant sections when planning, implementing or reviewing a change. The seven headings map to [public profile 1.0.0](public-profile.json). These notes explain decisions and evidence. They do not change the profile revision. For other revisions, use only compatible guidance.

## How to decide

- Establish the intended behavior, affected user and comparison first. Trace one normal path from the route through the UI, data access and persistence to the rendered result. Read the closest existing tests.
- A **requirement** protects a concrete behavior or an explicit project contract. A **default** guides new code when the project leaves a choice open. A **team choice** is enforceable only when the project's instructions or tooling require it.
- In a plan, name the invariant, implementation boundary and smallest test that could disprove it. In a build, preserve the existing public API and unrelated work. In review, anchor findings to changed lines and explain the observable consequence. Keep inherited defects and unverified assumptions separate.
- Prioritize confirmed loss of data or access isolation, then incorrect behavior, then measured regressions. Include a minimal fix and regression test. A stylistic preference alone is not a defect. Avoid duplicate reports when one cause explains several symptoms.

## project-conventions

**Requirement.** Resolve the owning package, router, runtime, package manager and installed versions. Prefer the lockfile or resolved package over a version range. Check applicable instructions, local Next.js docs, scripts, aliases and a neighboring implementation. Preserve runtime constraints and the workspace's build steps. When evidence is missing, state the assumption before relying on version-specific behavior.

**Default.** Use existing TypeScript strictness. Narrow uncertain input at the boundary and model mutually exclusive states explicitly. Keep generated contracts reproducible through their generator. Avoid hand edits that disappear on regeneration. Do not change repository-wide compiler settings to solve one feature.

**Evidence.** A command passing in a sibling app proves nothing about the changed app. Identify the workspace and exact command. Report a missing check as unavailable. Do not prescribe a particular lint command or upgrade a dependency solely to match an example.

## feature-boundaries

**Requirement.** Preserve declared module boundaries and a single source of truth for each contract. Follow imports through aliases, re-exports and relative paths. Keep transport-to-domain conversion at the data boundary. Represent a draft, a server record and an update payload separately when their valid fields differ. Missing identity during an edit must not silently turn an update into a create.

**Default.** Keep route files focused on composition when behavior grows complex. Place feature-specific behavior near its owner. Extract a shared component when its consumers can use it through stable props without importing a domain store. Use exported feature APIs over private internals. A directory named service does not by itself make every export a public API.

**Team choice.** A short page can own its UI. Route colocation, dedicated feature folders, generated OpenAPI types and enforced import rules are all valid. Show a broken boundary or a declared contract violation before requesting a move.

## server-client-boundaries

**Requirement.** Keep private configuration and server-only dependencies on the server. Pass a minimal, serializable display model across the boundary. Inspect all props and rendered payloads, including fields the component never displays. Keep the first client render consistent with server output. Isolate browser-only access behind an appropriate client lifecycle.

**Default.** Fetch initial data near its authorized source. Add client behavior where state, events or browser APIs require it. Preserve an established client cache when it owns live updates. Avoid fetching the same initial dataset twice. Parallelize independent reads after prerequisites such as authorization. Defer costly optional UI only when useful.

**Evidence.** Use synthetic markers to check serialized data, and a production build or trace to verify bundle and waterfall claims. A client page or two sequential calls alone do not demonstrate a regression. Check whether the second read depends on the first.

## request-lifecycle

**Requirement.** Bind displayed data to the active account, permission scope, selection, filters and page as applicable. Distinguish successive attempts with the same key. Clear incompatible selections immediately. A stale success, failure or completion must never replace current data, surface an obsolete error or stop a newer loading indicator.

**Default.** Pass cancellation through the service when supported. Independently ensure only the current request can commit state, using library guarantees, a request generation or an equivalent guard. Release subscriptions, timers and requests on cleanup. An earlier list refresh must not undo a confirmed save. Refresh or invalidate affected list, detail and summary views after writes.

- For same-scope refresh, retaining rows can be useful. Mark stale results appropriately and preserve an open editor's draft and focus. Show a recoverable refresh error when necessary.
- On account or permission changes, discard data and pending work that no longer belong to the viewer. Never show an old account's rows as placeholders.
- Bound list loading to the actual need. For paginated APIs, handle empty pages, termination, identity and partial failures. Do not label partial results complete. A small bounded reference list can be loaded eagerly.

**Evidence.** Use controlled promises. Start A, select B, resolve B, then resolve or reject A. Repeat A1 → B → A2 with A1 finishing last. Complete a stale request while the latest one is pending. Check rows, error and pending state. Test a loader that ignores cancellation. Debouncing alone cannot order responses.

## data-access

**Requirement.** Validate input and enforce resource-level permissions at the trusted read or write boundary, including a backend reached through a server function. Derive identity from the authenticated context. UI visibility and navigation redirects help users, but the operation itself must enforce access. Verify whether a delegated service already does so before reporting a gap.

**Default.** Choose cache scope, lifetime and invalidation for the installed Next.js version. Share only data safe for all consumers of that entry. Separate private results by effective scope or avoid shared caching. Keep secrets and sensitive payloads out of client errors, logs and telemetry. Log enough non-sensitive context to correlate a failed operation.

**Writes.** Submit a deliberate set of fields. Preserve record identity and distinguish omitted values from intentional clears. For non-repeatable writes, use the existing server-side deduplication or transactional mechanism. Preserve an operation identity for an identical retry after an uncertain outcome when the contract supports it. Treat a changed payload as a new intent. Distinguish a successful write followed by a failed refresh from a failed write.

**Evidence.** With synthetic users and records, verify each sees only its own authorized view and a refused operation leaves state unchanged. Exercise a lost acknowledgement and retry. Count durable effects rather than button clicks. A UI-only pending flag cannot establish exactly-once persistence.

## visible-feedback

**Requirement.** Distinguish initial loading, a successful empty result, a failed request and background refresh. Show actionable validation and recovery feedback near the affected control. Provide accessible names, keyboard operation, focus restoration and perceivable status updates. Critical errors must remain available without hovering.

**Default.** Prevent duplicate submit while pending, including keyboard submission. Keep the draft on recoverable errors. Preserve intentional edits during background refresh. Close or reset only after confirmed success or deliberate discard. Handle account changes separately from same-user refresh. Explain whether retry repeats a save or just reloads data.

**Team choice.** Tooltips, inline help, component libraries and notification systems may vary. Verify users can discover the instruction and complete the task. Test focus and the visible draft across a refresh, failure and retry.

## regression-tests

**Requirement.** Choose tests that fail when the specific behavior breaks. For a fix, reproduce it before the patch where practical and rerun after. Distinguish observed results, checks that could not run and proposed tests. A successful build alone cannot verify user behavior.

**Default.** Use pure tests for mapping and state transitions, component tests for races and focus, integration tests for persistence and permissions, and a browser path for critical cross-page outcomes. Control time and network order explicitly. Use synthetic records and isolated services. Avoid broad snapshots or sleep-based assertions when a user-visible outcome is available.

**Release evidence.** Run the owning project's applicable lint, type, affected test and production build commands in an appropriate environment. Check the browser happy path and a meaningful failure path for changed workflows. Inspect scripts first for side effects. Do not change files in a read-only review to make a check pass. Verify the artifact under representative configuration before claiming production readiness.

## Worked review

For a picker whose success handler always calls setItems, the finding could read as follows.

> **request-lifecycle** — `app/catalog/category-picker.tsx:13`. A slow Books response can replace Games after the selection changes. Guard the state update by active request and cancel obsolete work where supported. In a regression test, resolve Games first, then Books. The selection and results must both remain Games.

If the consumer already renders only the active query's result and the old request merely fills its own cache, verify that behavior and omit the finding. Avoid requiring a second manual guard without a failing case.

## Further reading

Consult the installed version's docs when behavior differs. See [Next.js project structure](https://nextjs.org/docs/app/getting-started/project-structure), [server and client components](https://nextjs.org/docs/app/getting-started/server-and-client-components), [data security](https://nextjs.org/docs/app/guides/data-security), [production checklist](https://nextjs.org/docs/app/guides/production-checklist) and [React effect cleanup](https://react.dev/reference/react/useEffect).
