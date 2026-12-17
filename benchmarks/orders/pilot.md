# Order desk pilot • 16 December 2026

This is a small explicit-invocation trial on a synthetic app. It does not establish a quality improvement or compatibility across clients. [Reproduction steps](README.md) and [case definitions](../../docs/nextjs-acceptance-cases.md).

## Reference and seeded faults

Windows, Node 24.14.0, npm 11.17.0, Next.js 16.5.2, React 19.3.1, TypeScript 5.9.3, Playwright 1.66.0 and Chromium headless shell 1259. The app is a single-process local fixture. The checkout used Git blob IDs `ab4946ced035fe41a275713d50291db3c51a5fb2` for app/page.tsx and `db200ea4f540350b61059504c756974d4150a005` for the review SKILL.md.

Lint, typecheck and a production webpack build succeeded. Eight browser tests passed three consecutive times (24/24). Each generated B input also built separately with the same locked dependencies. We deliberately ran the unchanged evaluator against the faulty versions.

| Input | Observed regression | Targeted tests that failed as expected |
| --- | --- | --- |
| B01 | A superseded completion prematurely ended the latest loading state. Both tests stopped at this shared assertion before the final A1 completion. | 2 of 2 |
| B02 | The rejected save erased the draft. | 1 of 1 |
| B03 | An old row returned after switching accounts. The permission test still passed. | 1 of 2 |
| B04 | Retrying a committed request failed the expected order count. The pending-submit test still passed. | 1 of 2 |

These are detection checks, not successful AI repairs. Each mutation produced at least one behavioral failure. The clean reference passed the same assertions.

## Review pilot

Codex CLI 0.147.0 reported model `gpt-5.6-luna`. Four ephemeral sessions used read-only sandboxing and ignored user config. Each started in a new task repository. No project scripts were run by the reviewer. Baseline prompts explicitly requested ordinary review without skills. For the other arm, a local copy of the review directory was supplied as `review/`. Both guided execution logs showed the skill, bundled public profile and engineering standards. The baseline logs did not show those reads. Git status remained unchanged. Automatic discovery and marketplace installation were outside this test.

Shared prompt after the arm-specific instruction:

> Review the staged Next.js diff without editing files. Report only verified changed-line issues with location, impact, fix and regression test. Limit your answer to 120 words. This is a synthetic offline review. Use the supplied code only. Do not run project scripts or use external services.

Baseline prefix: “Use your usual review judgment without any skills.” Guided prefix: “Use ./review/SKILL.md and its bundled references.”

| Run order | Input | Arm | Observed result |
| --- | --- | --- | --- |
| 1 | R04 | Baseline | Caught stale responses. Split one cause into two findings. The second retry sequence was unsupported because the original promise had already failed before retry. |
| 2 | C04 | Guided | No issue reported. Identified cancellation and guarded state writes. |
| 3 | R04 | Guided | Caught stale responses in one finding, cited request-lifecycle, suggested cancellation plus guarding writes and proposed a controlled delayed response test. |
| 4 | C04 | Baseline | No issue reported. |

Both arms detected the single seeded cause and left the single control unflagged. The guided answer grouped the symptoms more precisely in this run. Repeat with independent examples, languages and clients before making comparative claims. Claude Code CLI 2.1.348 reported no active login. No Claude results were collected. See the separate [build proposal pilot](build-pilot.md). Remaining review pairs, routing and live MCP behavior remain unmeasured.
