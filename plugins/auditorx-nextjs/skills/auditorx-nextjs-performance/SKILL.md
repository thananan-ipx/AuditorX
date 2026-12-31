---
name: auditorx-nextjs-performance
description: Diagnose or optimize Next.js App Router latency, request waterfalls, rendering, bundle size and caching with measurements.
---

# Next.js Performance

Pin one user action and metric. Read the affected route and its immediate callers. Distinguish server time, payload, client JS, hydration and interaction work. Diagnose without edits unless asked to optimize.

- Establish a reproducible baseline with the same build mode, dataset, account, device and network. Separate cold and warm runs. Check production behavior before attributing development-only calls to users.
- Trace dependency order before parallelizing. Trace both the import graph and network path. Check whether the client already bundles the requested data and compare reuse, freshness and payload trade-offs before caching. Separate per-render reuse from cross-request storage. For session-dependent flows compare a fresh sign-in with switching accounts in a warm browser and verify the resulting account. Verify installed version and configuration, authorization scope, freshness and invalidation. Never share account data to improve a benchmark.
- For client work, isolate repeated computation from rendering and network waits. Explain why a change would affect the measured path. Prefer a small reversible experiment. Keep loading, error and retry behavior observable.

Compare repeated before/after measurements under matched conditions and check correctness. If evidence is absent, name the hypothesis, exact probe and rejection criterion. Never invent timings, savings or a bottleneck.

Use supplied context first. Keep code local and skip MCP scans. Apply public 1.0.0 rules relevant to the task. Consult [standards](references/engineering-standards.md) only for needed sections or [profile](references/public-profile.json) for exact rule text.
