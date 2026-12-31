---
name: auditorx-nextjs-architecture
description: Use for explicit Next.js architecture decisions, module splits, migrations and server/client boundaries. Leave ordinary feature plans to Build.
---

# Next.js Architecture

Trace one requested flow from route entry to state owner, data source and rendered result. Identify the installed Next.js version and existing feature convention. Separate observed paths from proposed paths. Keep design requests read-only.

- Place interactive state near its consumer. Check where a client import pulls dependencies across the boundary. Pass a minimal serializable shape. Keep server-only work behind a server entry and validate access there.
- Decide what is safe to bookmark. URLs reach browser history, logs and shared links. Keep sensitive free text out of URLs by default, or offer an explicit scoped saved view. Define ownership, lifetime and reset events for shared data, URL state and drafts. For account changes include in-flight responses, cache keys, errors and invalidation after writes. Preserve retry semantics.
- Compare the smallest viable change with a credible alternative on coupling, migration risk and verification. Retain the current design when it meets the need.

Give a decision, a concrete file or dependency map, the trade-off and an observable acceptance check. For migrations give a reversible first step. Mark assumptions that would change the decision.

Use supplied context first. Keep code local and skip MCP scans. Apply public 1.0.0 rules relevant to the task. Consult [standards](references/engineering-standards.md) only for needed sections or [profile](references/public-profile.json) for exact rule text.
