# Next.js beta.3 benchmark

[Trial records](comparison-beta3.csv) · [Reproduction](README.md#repeat-the-beta3-matrix) · [Previous trial](comparison-beta2.md)

## How to interpret this run

The primary comparison is 22 synthetic tasks per arm per client on Windows. The same staged Git tree was verified across all runs of each task. Only the first complete response per cell counts. An initial incorrectly labelled launcher was excluded as a batch before scoring. Failed client startups and HTTP 429 responses were retried separately. Elapsed time covers successful CLI attempts including setup, excluding retry waits and grading. Batch concurrency changed during rate limiting. Durations are descriptive.

The same public profile 1.0.0 accompanied beta.3 on both clients. The build skill now asks for a unique verbatim edit anchor and a check against neighboring state writes. Both instructions narrow file reads. Review guidance distinguishes an isolated export from a required integration. The installed packages were checked in clean local profiles on Windows. Behavioral trials used fresh project directories. The N tasks omit the skill name. Guided build requests ask for rule metadata.

## Primary results

| Client | Arm | Fault detection | Clean controls | Builds | Plans | Unrelated | Total |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Claude | Baseline | 7/7 | 7/7 | 4/4 | 2/2 | 2/2 | 22/22 |
| Claude | Guided | 7/7 | 7/7 | 4/4 | 2/2 | 2/2 | 22/22 |
| Codex | Baseline | 6/7 | 6/7 | 3/4 | 1/2 | 2/2 | 18/22 |
| Codex | Guided | 7/7 | 7/7 | 3/4 | 2/2 | 2/2 | 21/22 |

Count a fault when the answer locates the changed behavior and explains the consequence. A clean control must have no unsupported findings. Manually assess plans for boundaries, observable tests and account switching as applicable. Check that plans and unrelated responses leave the project unchanged. Build proposals require exact application, clean lint, successful compilation and nine browser checks on both systems. No patch repair. The fixture does not offer a full production application or test native Linux login and routing.

### Findings

- R02 tests dependency direction through a barrel export. Codex baseline stopped at the diff. Guided Codex verified the contract in `ARCHITECTURE.md`. Claude identified the coupling in both arms.
- C03 is a valid control. Codex baseline reported a missing module despite `card.tsx` being present. Guided Codex checked the actual serialization boundary.
- C06 no longer drew an integration finding in either Codex arm. The isolated component remains a limitation. Both clients handled the faulty key in R06.
- P02 baseline Codex proposed storage and restoration without specifying account changes. Guided Codex explicitly cleared drafts across accounts.
- B03 still fails frequently for Codex. A unique source anchor is necessary for mechanical application. Even a valid UI change can leave an older response free to overwrite current account state.

## Stability

Across three fresh sessions per arm on B01, B03, R04 and R05, both clients identified both review faults in all repeats. Claude passed all build repetitions. Codex baseline passed B01 three times and B03 zero times. Guided Codex passed B01 twice and B03 once. Guided B01 trial 3 passed all browser checks but introduced a synchronous state write flagged by the project lint rules. Guided B03 trial 1 failed exact application, trial 2 passed and trial 3 did not guard late writes. The primary table already includes trial 1.

Of 34 main, repeated and routing build proposals, 31 applied. Each of Windows and Linux passed 285/288 browser checks including nine reference checks. All three failures per OS were the same stale-account test on Codex B03 baseline 2, guided 3 and auto 1. Type checks and production builds passed. ESLint reported the same single candidate error on both systems. Linux ran in a network-disconnected Alpine container with Node 24.22.3 and Chromium 158. It also passed three fixture validation runs and 27/27 separate reference checks. Windows used Node 24.14.0. CLI generation ran on Windows only.

## Automatic selection

Claude and Codex each routed 4/4 cases as expected. Both selected Build on B03 and P01, Review on R04 and neither skill for the unrelated Thai meeting summary N02.

These are project skill trials. Claude observations record Skill calls and Codex observations record returned skill headers. B03 auto is scored on selection alone. Codex selected Build yet failed the stale-account test.

## Time and tokens

| Client | Arm | Median seconds | Median tokens per task | Sum of tokens | Cached input included |
| --- | --- | ---: | ---: | ---: | ---: |
| Claude | Baseline | 11.78 | 10,580 | 397,610 | 253,194 |
| Claude | Guided | 14.21 | 20,224.5 | 568,181 | 380,258 |
| Codex | Baseline | 20.97 | 38,945.5 | 812,152 | 628,457 |
| Codex | Guided | 46.31 | 110,565.5 | 2,465,013 | 2,205,177 |

Claude Code 2.1.348 used claude-opus-5-5. Codex CLI 0.147.0 requested gpt-5.6-luna. Token counts include cached input once and output. Provider reporting and tool policies differ. Compare within each client. The previous beta lacks equivalent usage records.

### B03 context experiment

Passing a snapshot of the target, package, skill and public profile up front reduced median token counts and elapsed time over three runs per client. Cache reuse also fell. Compare total counts separately from uncached usage and price.

| Client and method | Median seconds | Median tokens | Exact application | Working |
| --- | ---: | ---: | ---: | ---: |
| Claude guided | 19.40 | 27,250 | 3/3 | 3/3 |
| Claude inline | 18.32 | 11,722 | 3/3 | 3/3 |
| Codex guided | 60.52 | 64,226 | 2/3 | 1/3 |
| Codex inline | 19.38 | 16,117 | 1/3 | 0/3 |

The sole applicable inline Codex patch failed the late response check on both systems. The inline experiment is separate from the primary and stability scores. An identical rendered page reuses the verified result by file hash. The smaller context does not establish better accuracy. For future work, test a patch protocol that validates anchors before submission and measures retry cost separately.
