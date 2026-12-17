# Claude Code and Codex comparison • 16 December 2026

[Per-run evidence](comparison-2026-12-16.csv) · [Reproduction guide](README.md#claude-code-trial) · [Case definitions](../../docs/nextjs-acceptance-cases.md)

The original suite showed no change in task pass count from adding the skill in either client. The guided Codex proposal avoided one extra failure in an exploratory retry test. The sample is too small to attribute that difference to the skill.

| CLI and arm | Build tasks | Original browser assertions by test | Review decisions | Supplemental checks | Median seconds per task |
| --- | ---: | ---: | ---: | ---: | ---: |
| Claude Code baseline | 4/4 | 32/32 | 2/2 | 4/4 | 15.3 |
| Claude Code guided | 4/4 | 32/32 | 2/2 | 4/4 | 24.9 |
| Codex baseline | 3/4 | 31/32 | 2/2 | 3/4 | 27.2 |
| Codex guided | 3/4 | 31/32 | 2/2 | 4/4 | 39.9 |

A build task passes if its proposed page passes all eight original browser tests. The four fixture variants in each arm each contain one seeded fault. The same eight tests run on each variant, so the totals are correlated. The supplemental check is excluded from the original score. Each review decision was assessed manually against the planted cause or the clean control. The 120-word target was not a scoring criterion.

## What happened

- **B01, asynchronous products.** All four proposals prevented stale results and errors from reaching the current view. Both guided proposals also cancelled superseded requests.
- **B02, failed save.** All four removed the reset of the draft note. The retry and refresh checks passed.
- **B03, account switch.** Both Claude proposals checked the active request generation before publishing data. Both Codex proposals changed the switcher UI without guarding the delayed write. After entering South, the old North row reappeared. The viewer denial test passed. This is a defect in a synthetic task, not an assessment of a deployed system.
- **B04, interrupted save.** All four handled an identical retry in the original suite. After inspecting proposals, we added a separate test for modifying the draft before leaving the same editor after losing the acknowledgement. The Codex baseline reused the previous operation ID for the changed payload. The other three assigned a new ID. Keep this case in future preregistered runs.
- **R04 / C04.** All four reviews identified the unguarded response in R04 and left C04 unflagged. Both guided R04 reviews named the request-lifecycle rule and proposed testing delayed success and failure. Both baseline reviews identified the core race too.

## Protocol and limits

Windows, Node 24, Next.js 16.5.2, React 19.3.1, Playwright 1.66.0. Claude Code 2.1.348 reported claude-opus-5-5. Codex CLI 0.147.0 reported gpt-5.6-luna. Local skills were from the unreleased 0.2.0-beta.1 package with public profile 1.0.0.

Each of the six prompts ran once per client and arm. B01 and B03 used Thai task text, with English evaluation constraints. Other prompts used English. Each fresh workspace matched the same staged Git tree across all four conditions per case. B01 and R04 intentionally share the same final source, but only R04 supplies a staged diff. The guided arm explicitly pointed to the relevant skill folder. The baseline omitted that folder and requested ordinary judgment. CLI tool permissions differed by client. No automatic discovery or unattended editing metric was collected.

Both clients returned JSON edit proposals for app/page.tsx. The evaluator inspected each diff, used the exact-match renderer and placed the candidates in separate routes with the same model, layout, mock API and trusted tests. Only the initial test URL varied by route. The account locator was broadened to accept renamed selectors without changing the expected data. The combined production build, lint and type checks passed. Each browser test used a new context. Of 153 runs, 150 passed including all nine reference checks. Repeating the two affected tests twice on six variants including the reference reproduced exactly the same three failures both times. No retries replaced initial results.

Timings include setup and CLI overhead. Up to two tasks ran concurrently per client. Do not treat these times as isolated model latency. Only six of the planned 22 cases were exercised. This run cannot establish general superiority, automatic routing reliability or release readiness.

## Next experiment

Before changing UI, ask the coding agent to identify what already works, trace each pending state write and specify the data that must be visible after an account change. Keep these six cases frozen. Add an unseen transfer case and repeat each condition with multiple seeds before drawing broader conclusions.
