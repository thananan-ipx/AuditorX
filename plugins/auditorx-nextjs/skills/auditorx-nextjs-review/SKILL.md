---
name: auditorx-nextjs-review
description: Review Next.js App Router code for regressions in diffs, staged changes and branch comparisons read-only. Exclude implementation requests and unrelated writing.
---

# Next.js review

1. Confirm comparison and owner. Read changed hunks, then only the nearest callers, contracts and tests needed to judge behavior on the installed version. Respect project instructions. Batch related reads. Stop once evidence is sufficient. Avoid lockfiles and repository-wide scans.
2. Compare before and after. Trace the changed value from input to visible effect through aliases, authorization, serialization, cache identity and state writes as applicable. Locate the earliest broken contract. Try a counterexample, then check whether existing guards prevent it. Check whether a regression test would fail without the fix.
3. Use the [public profile](references/public-profile.json). Read only the relevant [standards](references/engineering-standards.md) headings when needed. If connected, request `get_nextjs_standards` with `{"profile":"public"}`. Fall back to bundled rules on failure or incompatible profile or revision. Only an explicit scan request permits `check_code` on agreed files and the owning package.json. Exclude credentials and environment files. Use `get_scan_results` for pending scans.
4. Recheck each claim against changed lines. Drop style preferences and unsupported findings. An isolated export needs a caller only when the task requires integration. Merge duplicate symptoms. Report priority, location, rule ID, impact, smallest fix and a discriminating test. State when no issue is verified. Identify source/revision, checks run, gaps and separate scanner results. Do not edit files.
