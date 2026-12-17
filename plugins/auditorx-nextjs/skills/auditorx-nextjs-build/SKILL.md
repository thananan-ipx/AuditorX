---
name: auditorx-nextjs-build
description: Plan or implement Next.js App Router features and fix existing behavior, including async UI, forms and account changes. Use for coding or implementation plans, excluding diff-only reviews and unrelated prose tasks.
---

# Next.js build

**Scope first.** For plans, return boundaries, files, risks and observable tests without writing or generating files. Separate background refresh from page reload. Preserve in-memory edits for the active user and ask before retaining drafts on a device. For review only, use auditorx-nextjs-review.

**Diagnose before changing.** Locate the owning package, installed version, instructions and closest test. State the expected outcome and what already works. If the requested control already exists, preserve it. Reproduce a failure or trace a concrete counterexample before redesigning UI. Fix the first incorrect decision at its owner.

**Follow the data.** Trace event → request identity → trusted operation → state writes → rendered result. Check each success, error and completion against current scope. When accounts change, simulate a pending old read resolving after the switch. A reset alone cannot block a late write. For retries distinguish refusal, uncertain outcome and confirmed save. Reuse identity for identical retries only. Validate permissions at the trusted boundary.

**Patch precisely.** For text replacements copy the shortest unique anchor verbatim from the original source, including whitespace. Check each match once against that same snapshot, without overlapping edits. Compare neighboring success and failure paths for missing guards before changing controls. If context is incomplete, read just that range. Never reconstruct unchanged JSX from memory.

**Keep context small.** Start with the target file and one relevant contract. Stop gathering context once the decision is supported. Use the [public profile](references/public-profile.json) for rule IDs. Consult only relevant headings of [engineering standards](references/engineering-standards.md) if the decision needs detail. Skip broad scans, full lockfiles and repeated reads. Never upload code by default. If requested, retrieve public standards with `get_nextjs_standards` and `{"profile":"public"}`. Fall back to bundled rules on errors, incompatible revision or profile.

**Implement and self-review.** Preserve user work, dependencies and contracts. Add focused coverage where allowed. Replay the counterexample on the final diff and check an adjacent successful path. Run relevant project checks when permitted. Remove unrelated edits of your own. Report the cause, behavior change, files, profile source/revision, rule IDs, actual results and gaps. No implicit install, commit, push or deployment.
