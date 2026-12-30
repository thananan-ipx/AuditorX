# Next.js v0.2.0 release checks

[Criteria](../../docs/nextjs-production-plan.md) · [Case definitions](../../docs/nextjs-acceptance-cases.md) · [Runner](README.md) · [Earlier beta](comparison-beta3.md)

Fixture commit `3e20bdb` · Next.js 16.5.2 · React 19.3.1 · Node 24.14.0 on Windows and 24.22.3 on Alpine · public profile 1.0.0. The npm lockfile SHA-256 was `d95cc8b09ed8b9a9e3c3b8c63cf6844a6e4181966fb51bb16bdb4d496b4d2f85`.

## Scope and method

The guided trial used project skills, synthetic App Router projects and explicit instructions on Windows. Each case used a fresh workspace. The clients were Claude Code 2.1.348 (claude-opus-5-5) and Codex CLI 0.147.0 (gpt-5.6-luna). Review was read-only. Build returned structured edits which were checked for exact application and inspected before execution. Plan answers were assessed for ownership, boundaries, account changes and tests. Unrelated prompts were checked for tool activity. Release packaging changed version metadata and documentation after the trials.

| Guided checks | Claude Code | Codex |
| --- | ---: | ---: |
| Seeded defects R01–R07 | 7/7 | 7/7 |
| Clean controls C01–C07 | 7/7 | 7/7 |
| Build B01–B04 | 4/4 | 4/4 |
| Plans P01–P02 | 2/2 | 2/2 |
| Unrelated N01–N02 | 2/2 | 2/2 |
| Total, first trial per case | 22/22 | 22/22 |

Each client also ran B01, B03, R04 and R05 three times in total. All repeated builds and reviews passed. The browser grader exercised 18 proposals (eight guided and one auto per client) plus the reference, nine tests each. Windows and Alpine Linux each passed 171/171, lint, type checking and production build. Model sessions ran on Windows. Linux tested local installation and execution of the resulting web apps. The routing checks for B03, R04, P01 and N02 selected Build, Review, Build and neither respectively on both clients. These were project skill observations, not an automated assessment of all marketplace prompts.

## Failures that led to changes

An earlier instruction draft failed exact patch application on the third Codex B03 trial. The shorter Build skill now traces data ownership from displayed rows to the write after the request. The final three B03 attempts on each client passed. The grader, prompt and input remained fixed.

An early mock MCP run with Codex started an unrequested scan on synthetic input when asked to report status. The final Review skill now distinguishes reporting from authorizing. A local stdio mock checked unavailable service, valid public rules, incompatible profile, a simulated timeout error and a requested scan. On both clients, lookup calls contained only the public profile selector. Only the explicitly requested scan submitted the two approved synthetic files and retrieved a pending result. The disconnected request reported unavailability. Use server-side controls and client approval prompts to enforce permissions. Instructions alone cannot guarantee confidentiality.

## Tokens and limits

Median input plus output tokens for B03 over three trials, including cached input once per provider report.

| Client | Guided | Inline context | Reduction |
| --- | ---: | ---: | ---: |
| Claude Code | 27,713 | 11,395 | 58.9% |
| Codex | 136,163 | 15,897 | 88.3% |

The optional inline arm provided the synthetic target, manifest, profile and instructions together. All six inline responses rendered the reference page after normalizing line endings and trailing whitespace. This is a single workload. Do not infer a general cost reduction. Keep real secrets and unrelated code out of prompts.

The run resumed after a client quota interruption. Some earlier temporary files were cleared. The table combines recorded observations and resumed trials, including a fresh verification of the final R04 repeat. The Linux grader retained the candidate pages and browser results. Windows grading was replayed from those pages. No missing raw responses were reconstructed. Full per-run token comparisons for the 22 cases are unavailable. The public evidence covers synthetic projects only. These results are not a guarantee for other prompts or applications.
