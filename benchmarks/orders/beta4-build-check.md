# Next.js beta.4 development check

This is a focused B03 regression check. The [published beta.3 benchmark](comparison-beta3.md) remains the baseline for public claims. The Review skill did not change.

## Protocol

Use Windows, the original Thai B03 prompt and the guided arm of [claude-trial.ps1](claude-trial.ps1). Run three fresh sessions per client. Inspect the generated edits, render exact matches with [render-patch.mjs](render-patch.mjs) and grade in a disposable Windows copy of Order Lab. Reject proposals that fail TypeScript before compiling the remaining candidates together. The expected behavior is that a delayed response from the previous account cannot replace rows for the current account.

An initial instruction draft yielded three correct one-line guards from Claude. Codex returned no changes once and made two presentation-only changes. These exploratory attempts are excluded from the final six. The revised skill asks the client to identify the success write and the condition covering it separately from error and cleanup paths.

## Initial results at 2e62a7d

| Client | Attempt | Exact application | Type check | Browser | Finding |
| --- | --- | --- | --- | --- | --- |
| Claude Code (claude-opus-5-5) | 1–3 | 3/3 | 3/3 | 27/27 | Guarded the data write on all three runs |
| Codex (gpt-5.6-luna) | 1 | Yes | Pass | 9/9 | Guarded the data write |
| Codex | 2 | Yes | Pass | 8/9 | Renamed the control and extracted choices but left the stale write |
| Codex | 3 | Yes | Fail | Not run | TS2304 at lines 231 and 234, request version out of scope |

The original account selector did not accept the accessible name “Active account”. All nine tests for Codex attempt 2 initially stopped at the selector. Adding that name and rerunning the same five applicable proposals plus reference isolated the stale read. No answer was edited. The reference passed 9/9.

Build remains experimental. Exact application alone does not establish correctness. No full beta.4 matrix or Linux rerun has been performed.

## Follow-up on Codex after tracing collection ownership

The initial results above apply to commit `2e62a7d`. The follow-up changes the Build instructions only. Trace the displayed records backwards to their setter and inspect the publishing function separately. Distinguish the list of options in a selector from the records owned by the active account. Require a scope check before proposing a change to the request guard.

Three consecutive fresh guided Codex CLI 0.147.0 sessions (gpt-5.6-luna) used the unchanged Thai B03 prompt and identical input tree. No answers were retried or repaired. Each rendered exactly the reference page, restoring the existing request identity comparison on the success path without changing the account selector. See [per-run hashes and usage](beta4-codex-b03.csv). The rendered file hashes refer to the Windows test copies.

| Input | Browser checks | Expected result |
| --- | ---: | --- |
| Three Codex patches | 27/27 | Delayed responses cannot replace current rows |
| Reference | 9/9 | All checks pass |
| Unmodified B03 fixture | 8/9 | The in-flight account-switch regression fails |

The negative control uses the grader's baseline route slot for the unmodified fixture. It is not an extra model run. The test holds the North refresh until South has loaded and checks the final rows. Lint, TypeScript and production build passed. The fixture, patch matcher, tests and client runner remained unchanged from the initial beta.4 check. Reproduce by running `./claude-trial.ps1 -Case B03 -Arm guided -Client codex -Run` three times in this directory and following the [grading guide](README.md#grade-reviewed-proposals).

This is a targeted retest of a known failure after tuning the instructions. It does not establish performance on unseen tasks, an unprompted session, or the full suite. The updated wording has not been retested with Claude.
