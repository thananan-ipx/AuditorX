---
name: auditorx-nextjs-build
description: Plan or implement Next.js App Router features and repairs, including async data, account switching, forms and filters. Exclude diff-only reviews and unrelated tasks.
---

# Next.js build

Read the target file first. Respect project instructions and the owning package. For plans, give boundaries, files, risks and observable tests without edits. For diff-only reviews use auditorx-nextjs-review.

## Data ownership comes before UI

For scoped lists, distinguish records owned by a selection from the options in the selector. รายการของบัญชีหมายถึงข้อมูลภายใต้บัญชีนั้น แยกจากรายชื่อบัญชีในเมนู. When switching already works in the UI, preserve it. Check whether the displayed records can come from a previous selection. Renaming a label or adding a second account list cannot fix that failure.

For any change of context (tenant, account, category, query), work **backwards from the rendered collection**:

1. Identify the state supplying the rows. Find every setter of that state. Ignore resets for the moment. Locate the function that **publishes fetched data** after parsing a response.
2. Read that function alone again, from the request start through cleanup. Compare all three paths: success, error, finalization. Copy the exact statement that stores the successful result and identify its enclosing condition. Never assume a condition on another line protects this one.
3. Simulate A starting, B starting, B resolving, A resolving. If the last write can replace B, repair that write in the data loader. A disabled selector, a reset on switch, and a guarded error handler cannot prevent it. Preserve existing authorization checks.
4. If a sibling path already compares a local request token with the live token, reuse its exact condition **inside the same function** on each unprotected stale write. An early return before publishing is also valid. Verify lexical scope. Never use a token declared in another callback. If a library already guarantees freshness, preserve it.

For a structured proposal, include the original success statement, its actual guard or “unguarded”, and the post-change condition in verification. Reject your own proposal if replaying A after B would still replace B. Keep working controls unchanged.

## Deliver a minimal change

- Use the shortest unique source substring for each replacement. Copy verbatim without leading indentation where possible. Check uniqueness, non-overlap and scope. Avoid reformatting unrelated JSX.
- Preserve drafts across refresh and isolate them by user. Ask before device persistence. Distinguish refusal from an unknown save outcome. Reuse identity for identical retries only. Avoid synchronous effect resets where an event or derived value suffices.
- Consult the [public profile](references/public-profile.json) for IDs and only relevant [standards](references/engineering-standards.md) sections. Skip broad scans and lockfiles. No default uploads. On request use get_nextjs_standards with {"profile":"public"} and fall back to bundled rules on failure or incompatible profile or revision.
- Check the normal path, delayed successes and delayed failures. Run permitted checks. Report cause, files, profile source and revision, rule IDs, tests and gaps. Preserve user work. No implicit install, commit, push or deployment.
