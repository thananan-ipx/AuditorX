---
name: auditorx-nextjs-build
description: Plan or implement Next.js App Router changes, including async UI, forms, account switching and data loading. Exclude diff-only reviews and unrelated writing.
---

# Next.js build

Start with the target file and the owning package. Respect project instructions, the installed version and nearby tests. For plans, describe ownership, risks, files and observable tests without editing. For diff-only requests use the auditorx-nextjs-review skill.

## Find the missing behavior

Map each requested outcome to existing code first. A control that already lists and selects accounts satisfies the switching UI requirement. Keep working controls, labels and markup intact unless the user asks for a design change. Look for the data error that makes a working feature appear broken.

### Verify async writes before declaring success

When a selection changes which data is visible, inspect the read function in isolation. In your verification quote the exact success write and the condition that dominates it. If there is no such condition, say "unguarded". Check error and cleanup separately. A check in catch or finally cannot protect a write in try.

For example, after switching from A to B, let B complete first. If A can still run `applyRows(rows)`, the view can show A under B. Reuse the existing request identity comparison at the success write. Do not invent a second counter or rebuild the selector. Clearing state at the start of B does not invalidate a later write. Keep authorization at the trusted boundary.

A no-change conclusion needs evidence from the original source for each relevant path. Never infer a guard from a variable name or a neighboring branch.

Preserve draft edits across background refresh. Distinguish a reload from an account change. Ask before retaining data on a device. For failed saves, distinguish refusal, uncertain completion and successful commit. Reuse an operation ID only for identical retries.

## Make the smallest verifiable change

- Prefer a single edit at the first incorrect decision. For structured patches, copy only the shortest unique changed statement from the original snapshot, excluding indentation where possible. Verify every before string occurs exactly once and edits are disjoint. Never retype an unchanged JSX block.
- Check existing lint conventions. Avoid synchronous state resets inside effects when values can be derived or reset at the event boundary.
- Test the failing sequence and the normal path. Include late failures as well as successes. Run relevant checks when allowed. Preserve user edits. No implicit install, commit, push or deployment.
- Use the [public profile](references/public-profile.json) for rule IDs and only relevant [standards](references/engineering-standards.md) sections as needed. Skip broad scans, lockfiles and repeated reads. Never upload code by default. On request use get_nextjs_standards with {"profile":"public"}. Fall back to bundled rules on failure or incompatible profile or revision.
- Report the cause, changed files, behavioral result, profile source and revision, rule IDs, checks run and remaining gaps.
