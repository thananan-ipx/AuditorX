# Next.js 0.3.0 development checks

These are smoke tests on synthetic data. The [50-case comparison](README.md#compare-all-50-cases) has not been scored. Keep the [0.2.0 results](release-0.2.0.md) separate.

## Local checks on Windows

- Codex and Claude Code installed the local marketplace in fresh profiles. Each copy matched the six skills, including public profile 1.0.0 and the engineering references. Run `node scripts/check-skills.mjs`, `./scripts/test-codex.ps1` and `./scripts/test-claude.ps1` from the repository root in PowerShell 7.3 or newer.
- A01, Claude Code inline. The design traced the login cookie, client interactions, server read options and reload behavior. No migration was executed.
- T01, independent test design. The evaluator adapted the resulting test to run standalone. Removing only the filter page reset made the second-page lookup fail with zero rows instead of one. Restoring the source passed all nine existing tests plus the [reference test](t01.reference.ts).
- F01, Codex inline. Two free-form unified diffs failed to apply. The revised lab now accepts exact before/after edits. The new trial extracted the filter in the same file and the renderer matched both replacements. After inspection the disposable copy passed lint, type checking, production build and 10/10 Playwright tests. This checks the lab workflow. A free-form patch still needs independent verification.
- E02, both clients. Both identified session-dependent responses, rejected global caching and proposed a measurement plan. No production latency was measured.

## Optional context experiment

One E02 trial per client and arm. Input includes cached tokens once. The inline arm supplies the synthetic project snapshot and selected skill in the prompt. The guided arm reads the workspace.

| Client | Guided input + output | Inline input + output |
| --- | ---: | ---: |
| Claude Code (claude-opus-5-5) | 57,966 + 2,581 | 10,451 + 2,399 |
| Codex (gpt-5.6-luna) | 99,085 + 1,815 | 15,548 + 798 |

These totals depend on tool calls and response length. They do not predict cost or token savings on other projects. Inline mode is an optional benchmark setting. It does not upload project snapshots during plugin installation or change the default workflow.
