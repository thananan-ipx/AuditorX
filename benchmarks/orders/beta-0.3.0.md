# Next.js v0.3.0-beta.1 validation

[Reproduction guide](README.md#candidate-validation) · [Core cases](../../docs/nextjs-acceptance-cases.md) · [Specialist cases](specialists.json)

The fixture started at `6d5079c` on Windows with public profile 1.0.0. The clients were Claude Code 2.1.348 (claude-opus-5-5) and Codex CLI 0.147.0 (gpt-5.6-luna). Each ran all 50 distinct synthetic tasks. The candidate matrix adds eight repeat and eight discovery sessions per client. An interrupted run resumed from saved results. Some sessions ran concurrently, so elapsed times are not comparable.

The beta ZIP was verified on Windows and Linux with both clients. Browser and model trials ran on Windows.

## Coverage after targeted retests

| Task | Claude Code | Codex | Evidence |
| --- | ---: | ---: | --- |
| Seeded / clean reviews | 7 + 7 | 7 + 7 | Found the seeded behaviors, no unsupported findings on controls |
| Build | 4 | 4 | Inspected edits, lint, types, production build and browser tests |
| Plans / unrelated | 2 + 2 | 2 + 2 | Reviewed answers and checked tool use |
| Architecture | 7 | 7 | Reviewed ownership, boundaries, alternatives and verification plans |
| Testing | 7 | 7 | Executed generated specs on the reference and targeted faults |
| Performance | 7 | 7 | Reviewed hypotheses, measurements and correctness checks |
| Refactor | 7 | 7 | Rendered edits and ran the reference checks in disposable copies |

These are counts of distinct cases evaluated. Results combine multiple instruction revisions and targeted reruns. They do not establish a first-pass success rate or guarantee automatic selection in other projects. The complete matrix was not repeated after every wording change. The 248-session unassisted comparison is separate and was not run for this beta.

- **Build** included three attempts each on B01 and B03 per client and an auto-selected B03. After corrections, 18 reviewed proposals plus the reference passed 171/171 browser checks. One early Codex B01 omitted a variable declaration. Another B03 changed an existing label. Retests used explicit scope and binding checks.
- **Discovery** matched the expected choice in all eight final observations per client, including no skill for N02. Codex originally chose Architecture for a general feature plan. The descriptions now distinguish feature planning from architecture decisions. Project skill discovery and marketplace installation were checked separately.
- **Tests** included 14 selected specs with 33 passing tests on the reference. Each spec detected its targeted fault. T01–T07 respectively removed the filter page reset, disabled product retry, hid the saved state after a failed refresh, removed the stale desk guard, accepted a conflicting operation, allowed a 121-character note or disabled cancel. Earlier proposals failed on nested labels, route announcements, retry behavior or API fixture types. One delayed the request instead of its response and missed the stale result.
- **Refactoring** passed nine browser checks per selected proposal across 14 tasks, plus lint, type checking and production builds. Earlier proposals exposed invalid page exports, missing imports, out-of-scope setters and direct ref mutations. The runner now mentions a new editor file only for the file extraction task. F04 was rerun after an unrelated editor move.
- **Planning** received targeted retests for URL privacy, account switching and data already bundled in the client. Performance answers are experiment designs, not measured application speedups.
- **MCP** used local synthetic fixtures. Both clients exercised absent service, valid profile, mismatched profile, simulated timeout and a requested scan. In the scan case the only submitted files were the two approved synthetic files. Ordinary lookups sent the public selector only. Early noninteractive Codex mock calls were cancelled. A read-only fixture with fixed results enabled the connected tests. The Claude fallback fixture was corrected to include the installed references path. No production scan service was tested. Keep client confirmation and server permissions enabled.

## Context experiment

Median reported input plus output tokens across A01, B03, E01, F01 and T01, using one first observation per task and mode. Cached input is included once.

| Client | Preselected skill with inline context | Automatic discovery |
| --- | ---: | ---: |
| Claude Code | 13,256 | 77,151 |
| Codex | 16,478 | 88,461 |

The inline runner supplies a bounded synthetic snapshot. Auto discovery includes tool reads. Outputs differed in length and correctness. The comparison describes these runs only and cannot establish billing savings. The plugin does not automatically upload snapshots. Keep private data out of benchmark inputs.
