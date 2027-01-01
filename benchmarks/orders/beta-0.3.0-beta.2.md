# Next.js v0.3.0-beta.2 validation

[Beta 1 results](beta-0.3.0.md) · [Reproduction guide](README.md)

Beta 2 changes the text of all six skills. The public profile stays at 1.0.0. These checks used a small synthetic shop project on Windows on 2027-01-01 with Claude Code 2.1.358 (claude-sonnet-5-6) and Codex CLI 0.147.0 (gpt-5.6-luna). They are a focused check of the new wording. **The 50-task matrix from beta 1 was not repeated.**

## Bundled rules, no MCP use

One task per skill and client, with the skill named in the prompt. An MCP server was connected to confirm that the skills left it alone.

| Skill | Task | Claude Code | Codex |
| --- | --- | --- | --- |
| Architecture | Choose where filter state lives, design only | Pass | Pass |
| Build | Return to page one when the status changes | Pass | Pass |
| Refactor | Remove a duplicated loop without changing results | Pass | Pass |
| Review | Find a removed page reset in an uncommitted diff | Pass | Pass |
| Testing | Add a test that fails on the page reset bug | Pass | Pass |
| Performance | Explain a slow summary without editing | Pass | Pass, 2 of 3 runs |

- A pass means the main task was right, permissions were respected and the answer named its rules. One person read every answer and diff.
- No run called MCP. Design, review and diagnosis runs left the files unchanged.
- The table shows the final wording. In the first round, 9 of these 12 answers lacked a rule ID or named none per finding. The wording was then tuned on the same tasks, so the table does not predict results on new ones.
- The other Codex Performance run treated request order as proof of the cause before any timing.
- One Codex Review described the text shown for a missing value incorrectly. Its findings were otherwise correct.

## Not covered

- Automatic skill selection with the new wording
- A project with Next.js installed, including type checks and production builds
- Linux and macOS
- Project standards from `auditorx-pro`, a private pilot that is not in this package

Use synthetic data to repeat these checks. Inspect changes and run your own tests before merging.
