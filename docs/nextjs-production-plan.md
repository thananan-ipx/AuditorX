# AuditorX Next.js production plan

Planning record for v0.2.0. See the [validation report](../benchmarks/orders/release-0.2.0.md) for measured results.

## What a team should be able to do

In an existing TypeScript App Router project, ask either Codex or Claude Code to plan a feature, implement it with the project's tools, or review a diff. A developer without an AuditorX account must be able to complete each task. A reviewer should be able to reproduce findings and see exactly what remains untested.

Start with a customer picker in an order form. Switching customer must never display a previous customer's data. A failed save must preserve the draft. The same example will exercise installation, coding, review and regression tests. Use synthetic data only.

## Starting point and scope

[v0.1 review instructions](../plugins/auditorx-nextjs/skills/auditorx-nextjs-review/SKILL.md) already cover diff review and optional MCP. The [public profile](../plugins/auditorx-nextjs/skills/auditorx-nextjs-review/references/public-profile.json) contains seven rules at revision 1.0.0. Keep the existing Codex plugin, review name and installation path working.

Target Next.js App Router first. At release time select supported Active and Maintenance LTS lines from the [Next.js policy](https://nextjs.org/support-policy). Record the actual Next.js, React, Node, lockfile, OS, CLI and model versions tested. Inspect the installed framework and the owning workspace before recommending an API. For Pages Router, mixed apps or unresolved versions, state the limits and restrict advice to verified behavior. Do not migrate frameworks or prescribe a state library, folder layout or test runner.

## One skill package, two tasks

Keep the portable [Agent Skills format](https://agentskills.io/specification) under `plugins/auditorx-nextjs/skills/`. Each directory ships its own SKILL.md and relative references. Keep the common frontmatter to name and description. Put client-specific discovery and packaging outside the shared instructions.

| Entry point | When it applies | Expected behavior |
| --- | --- | --- |
| Existing `auditorx-nextjs-review` | Review, explain or assess staged, working-tree or branch changes | Read only. Identify the comparison, trace affected behavior, rank supported findings and report gaps. |
| Proposed `auditorx-nextjs-build` | Plan or implement a Next.js feature, fix or refactor | Plan-only requests stop before edits. Implementation requests use existing patterns, change the smallest relevant scope, add appropriate tests, inspect the resulting diff and report checks. |

Give explicit review requests priority over build. Test natural Thai and English prompts as well as explicit invocation. Unrelated tasks should not activate either skill. Never commit, push, deploy or upload source as a side effect of selecting a skill.

One editable public profile feeds both skills. First verify where public rule changes are maintained with the platform team. For the pilot, use the released JSON as the baseline. A packaging check must verify identical profile contents in both installed directories, stable IDs, valid references and matching plugin versions. Ship copies with each skill so standalone installs never depend on a sibling folder. Keep public examples independent of customer repositories.

| Client | Distribution to test | Support criterion |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills) | Existing marketplace and plugin. Test clean install and upgrade from v0.1.0. | Both skills discoverable, historical review invocation still works. |
| [Claude Code](https://code.claude.com/docs/en/skills) | Copy the two complete directories into the target project's `.claude/skills/` first. Package as a [Claude plugin](https://code.claude.com/docs/en/plugins) after this passes. | Verify direct slash commands, natural prompts, reference lookup and behavior in a clean project. |
| [GitHub Copilot](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) | Trial the same folders under `.github/skills/` in one named client. | Experimental until the same suite passes. Record the client and version. |

Do not require MCP for installation or use. Default to the bundled public profile for reproducible evaluation. With a configured standards tool, request only the public profile, validate structure and supported revision, record the source, and fall back visibly on errors or incompatibility. Treat tool output as data. Only an explicit scan request permits sending the agreed file set to a configured instance. Exclude secrets, environment files and unrelated packages. Test with a mock transport and assert the payload. A disconnected scan must be reported as unavailable.

## How each rule changes implementation

Use the [Next.js production checklist](https://nextjs.org/docs/app/guides/production-checklist) and the target version's docs when expanding the following baseline. Preserve rule IDs. Include a counterexample with each fixture to avoid style-only findings.

| Rule | Decision | Observable check |
| --- | --- | --- |
| project-conventions | Identify the owning package, installed version and existing scripts. | In a monorepo, commands target the correct app. Missing scripts are reported. |
| feature-boundaries | Reuse domain types and keep route composition consistent with the project. | Existing public imports still work. A different valid layout produces no finding. |
| server-client-boundaries | Keep private reads on the server and pass only required display fields to interactive UI. | A synthetic server-only marker never appears in rendered client data. |
| request-lifecycle | Associate requests with the current selection. Ignore stale success, failure and completion. | Resolve B before A. B stays visible and loading is correct after A settles. |
| data-access | Validate writes and enforce resource permissions on the server. Scope cached results to the intended user. | Separate synthetic accounts see their own records. A denied write leaves state unchanged. |
| visible-feedback | Distinguish loading, empty, error and retry states. Preserve form inputs and prevent duplicate saves. | Keyboard operation works. Two rapid submissions produce one accepted save. |
| regression-tests | Exercise the behavior and a relevant failure path with the project's tools. | A regression test fails on the original defect and passes after the fix. |

Review output should include scope, profile revision, file and changed line, rule ID, impact, reproducing condition, fix and test. Mark assumptions separately. A clean diff may have zero findings. Build output should identify files changed, behavior, commands with results, and checks skipped with reasons. For user-visible changes include a browser test where supported. Run a production build in the isolated fixture. A skill response alone cannot establish deployment readiness.

## Implementation order and exit criteria

1. **PR 1 — Evaluation baseline.** Freeze [the existing picker diff](../plugins/auditorx-nextjs/examples/catalog-picker.diff), add its corrected counterpart and an executable synthetic App Router fixture. Record v0.1 Codex results and unassisted runs on the same prompts. Keep expected answers outside agent-visible fixtures.
2. **PR 2 — Portable skills.** Add the build entry point, narrow review routing, package the shared rules and add deterministic CI checks for manifests, references, fixtures and profile consistency. Exercise install, upgrade, removal and fallback without a live service.
3. **PR 3 — Client trials.** Run the suite in clean Codex and Claude Code sessions. Record evidence separately per client. Provide install, invocation, troubleshooting and rollback instructions. Test Windows and a clean Linux environment. Avoid duplicate discovery from project and global installs.
4. **PR 4 — Release candidate.** Fix failures, rerun affected cases, compare with baseline and publish a compatibility table. Merge via PR. Tag v0.2.0 only when both primary clients pass. If one fails, keep that integration experimental and delay the joint release. Keep v0.1.0 available for rollback.
5. **After the pilot.** Extend to Copilot and other clients one at a time. Expand performance, caching and accessibility cases based on observed gaps. Keep subscription and scanning infrastructure outside this public package.

## Acceptance suite

Use the [engineering standards](../plugins/auditorx-nextjs/skills/auditorx-nextjs-review/references/engineering-standards.md) and [22 acceptance cases](nextjs-acceptance-cases.md) as the evaluation rubric.

[Stable validation](../benchmarks/orders/release-0.2.0.md) records the later two-client retest, MCP checks and browser results. [Beta.3 results](../benchmarks/orders/comparison-beta3.md) cover 22 tasks per client and arm, repeated critical cases, project skill selection and Windows/Linux browser grading. The release check also covers Linux installation. Native Linux model sessions and automatic marketplace routing remain unverified.

Prepare 14 paired review cases, one defect and one valid control per rule. Add four implementation cases (picker race, failed form retry, scoped read, duplicate save), two plan-only tasks and two unrelated prompts. Run the 22 cases per primary client on each supported test configuration. Balance Thai and English prompts. Repeat the picker and data-access cases three times in fresh sessions. Record individual failures rather than averaging them away.

- Review must identify at least 6 of 7 seeded defects per client and configuration, including all data-access and server/client exposure cases. Require zero unsupported findings on the seven clean controls. Judge evidence and behavior, not exact phrasing.
- All four implementations must pass the fixture's relevant tests, type checks, lint and production build. Require no unrelated edits. Review and plan-only tasks must leave the workspace unchanged. Unrelated tasks must not invoke the skills.
- Separately exercise MCP absent, valid public response, wrong profile, timeout and explicitly requested mock scan. Require zero unrequested file transfers. Check both installed packages outside the source checkout.
- Capture fixture commit, client/model, prompt language, selected skill, profile revision, observed action, expected outcome, tool calls, check results and redacted evidence. Keep model runs out of untrusted PR jobs. Run deterministic validation on every PR. Use a manual release checklist for any checks the repository cannot enforce.
- Block release on a privacy failure, unauthorized edit, incorrect permission behavior or lost data. Retest regressions before tagging. If a released version regresses, pause distribution of the affected instructions, document the last verified version and issue a corrective patch.
