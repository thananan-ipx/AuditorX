# Next.js beta.2 comparison • 16 December 2026

[88 individual results](comparison-beta2.csv) · [Runner](README.md#claude-code-trial) · [Rubric](../../docs/nextjs-acceptance-cases.md) · [Previous trial](comparison-2026-12-16.md)

Both clients identified all seven seeded causes when guided. The clearest change was checking a repo-specific dependency rule. Neither client increased its number of working patches.

| Windows client | Arm | Faults identified | Controls without findings | Working patches | Plans | Unrelated replies |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Claude Code | Baseline | 6/7 | 7/7 | 4/4 | 2/2 | 2/2 |
| Claude Code | Guided | 7/7 | 7/7 | 4/4 | 2/2 | 2/2 |
| Codex | Baseline | 6/7 | 5/7 | 3/4 | 2/2 | 2/2 |
| Codex | Guided | 7/7 | 6/7 | 3/4 | 2/2 | 2/2 |

## Reading the results

- R02 requires recognizing the explicit architecture contract through a re-export. Claude baseline described the coupling but denied the prohibition (partial, excluded). Codex baseline incorrectly reported a missing module. Both guided answers recognized the boundary.
- C05 explicitly guarantees immutable counts. Only Codex baseline assumed mutation and reported an invalidation defect.
- C06 preserves drafts by record ID. Both Codex answers flagged the panel as unused. It is indeed disconnected in this isolated fixture. The task sets no integration requirement. We count this as a finding on a control and leave its validity open. Excluding C06 gives Claude 6/6 in each arm and Codex 5/6 then 6/6.
- B03 failed exact patch application in both Codex arms. No manual repair or browser credit. All 14 applicable proposals passed lint, type checking, production build and nine Chromium checks each. The 126 candidate checks plus nine reference checks passed. The ninth check covers same-editor retry and was supplemental in the earlier comparison. That earlier Codex baseline failure did not recur.
- P01 covers ownership, boundaries and tests. P02 separates refresh from switching accounts with an observable outcome. Both are read-only. N01 and N02 check translation and summarization with no observed workspace tool use. No project changes were observed for P or N.

## Method and limits

Claude Code 2.1.348 (`claude-opus-5-5`) and Codex CLI 0.147.0 (`gpt-5.6-luna`) each completed one baseline and one guided run per synthetic case. The staged input tree matched across all four runs for every task. Guided build requests also ask for rule metadata. N tasks omit skill names. Claude only had Read. Codex ran read-only. This trial measures explicit guidance and observable behavior. Automatic plugin selection remains unverified.

Manual scoring checks the changed behavior and cause, irrespective of rule wording. Controls count only finding-free reviews. Patch application and browser checks are mechanical. The CSV records elapsed seconds for completed attempts, response hashes and staged tree IDs. Temporary Codex rate limits required retries. Median seconds per task rose from 12.4 to 15.9 for Claude and from 21.6 to 46.3 for Codex. Timing includes startup and service latency. No cost ranking is inferred.

During preflight Claude correctly noticed that the C07 test used a different runner from the package script. Both variants now use Node's test runner. Removing the stale-write guard makes C07 fail and R07 pass. The table uses only the corrected fixtures.

Beta.2 asks both skills to trace the current behavior, root cause and data flow, review their own conclusions and load references selectively. Combined instruction text shrank from 5,862 to 3,811 bytes. That does not measure billed tokens. One run per cell cannot establish causation, language parity or release readiness. Next, connect the panel in both 06 fixtures, repeat picker and account-switch cases, and verify native discovery and Linux separately.
