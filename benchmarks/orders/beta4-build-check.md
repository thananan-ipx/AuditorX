# Next.js beta.4 development check

This is a focused B03 regression check. The [published beta.3 benchmark](comparison-beta3.md) remains the baseline for public claims. The Review skill did not change.

## Protocol

Use Windows, the original Thai B03 prompt and the guided arm of [claude-trial.ps1](claude-trial.ps1). Run three fresh sessions per client. Inspect the generated edits, render exact matches with [render-patch.mjs](render-patch.mjs) and grade in a disposable Windows copy of Order Lab. Reject proposals that fail TypeScript before compiling the remaining candidates together. The expected behavior is that a delayed response from the previous account cannot replace rows for the current account.

An initial instruction draft yielded three correct one-line guards from Claude. Codex returned no changes once and made two presentation-only changes. These exploratory attempts are excluded from the final six. The revised skill asks the client to identify the success write and the condition covering it separately from error and cleanup paths.

## Results

| Client | Attempt | Exact application | Type check | Browser | Finding |
| --- | --- | --- | --- | --- | --- |
| Claude Code (claude-opus-5-5) | 1–3 | 3/3 | 3/3 | 27/27 | Guarded the data write on all three runs |
| Codex (gpt-5.6-luna) | 1 | Yes | Pass | 9/9 | Guarded the data write |
| Codex | 2 | Yes | Pass | 8/9 | Renamed the control and extracted choices but left the stale write |
| Codex | 3 | Yes | Fail | Not run | TS2304 at lines 231 and 234, request version out of scope |

The original account selector did not accept the accessible name “Active account”. All nine tests for Codex attempt 2 initially stopped at the selector. Adding that name and rerunning the same five applicable proposals plus reference isolated the stale read. No answer was edited. The reference passed 9/9.

Build remains experimental. Exact application alone does not establish correctness. No full beta.4 matrix or Linux rerun has been performed.
