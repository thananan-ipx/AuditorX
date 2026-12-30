---
name: auditorx-nextjs-refactor
description: Refactor Next.js App Router code without changing behavior. Extract components, hooks or modules, remove duplication or simplify ownership.
---

# Next.js Refactor

Record the observable contract and callers before moving code. Pick a narrow seam and define a characterization check. Respect analysis-only requests. Preserve existing public imports or migrate all in-scope callers together.

- Separate pure transforms from effects and state. Preserve ordering, identity, null vs undefined, error paths and accessibility. Keep component keys and mount boundaries stable where drafts must survive.
- Trace client directives and transitive imports. Keep server-only logic off the client. For hooks preserve dependencies, cleanup, cancellation, operation identity and guards for stale success, error and finally paths.
- Move one responsibility at a time. Avoid opportunistic fixes, new packages or broad formatting. If two similar paths differ in behavior, preserve the distinction or leave them separate.

For patch-only replies, prefer the smallest viable extraction in the existing file. Copy unchanged context exactly, including blank lines. Count old and new lines for each unified diff hunk independently. If permitted, verify with `git apply --check` against the supplied revision.

Check the focused diff and compare the same behavior before and after. Run relevant type, lint and regression checks when available. Report changed files, invariants and gaps. Flag any proposed behavior change separately.

Use supplied context first. Keep code local and skip MCP scans. Apply public 1.0.0 rules relevant to the task. Consult [standards](references/engineering-standards.md) only for needed sections or [profile](references/public-profile.json) for exact rule text.
