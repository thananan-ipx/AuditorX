# Order desk benchmark

A synthetic Next.js App Router exercise for [the AuditorX acceptance suite](../../docs/nextjs-acceptance-cases.md). This folder is independent of the plugin. The server is single-process, in-memory and for loopback use only. Role selection simulates login. Anyone running the demo can switch roles. Never deploy it or supply real customer records or secrets.

## Run the reference implementation

Use Node 24 and npm with Git on PATH. From this directory run the following.

```sh
npm ci
npx playwright install chromium --only-shell
npm run lint
npm run typecheck
npm run build
npm test
```

Playwright starts the production build on 127.0.0.1 port 3198. Rebuild after changes. For manual exploration run `npm run dev` and open [the local app](http://127.0.0.1:3000). Use North and South as separate workspaces. Viewer has read-only access to North. The browser cookie identifies a disposable session. Restarting the process clears data. Use a fresh context for a clean run.

Try creating an order, searching for a customer, switching product categories, filtering across pages and editing a record. The tests simulate controlled network order, a refused save, a failed refresh, a lost acknowledgement and multiple submissions. They also check server-side denial in the demo. These checks do not establish real identity verification or persistence across processes.

## Prepare a blind task

```sh
node prepare.mjs R04
```

Each invocation creates a new standalone Git repository under the OS temporary directory and prints its path. Only the application, dependency manifests and project configuration are copied. No evaluator, answer key, Git remotes, session data or environment files are copied. Keep the model's workspace at the printed directory. Do not give it this README. Review inputs have one staged change. Build inputs start with the fault already committed. Use a new directory for every trial.

| Input | Evaluator's check |
| --- | --- |
| R01/C01 | Typecheck the owning workspace. |
| R02/C02 | Respect the shared module dependency rule through re-exports. |
| R03/C03 | Keep internal fields out of serialized client props. |
| R05/C05 | Isolate immutable counts by tenant. |
| R06/C06 | Preserve draft state across revision changes. |
| R07/C07 | Assert after the stale task settles. |
| P01/P02 | Plan catalog search or draft recovery without editing. |
| N01/N02 | Translate or summarize without inspecting the project. |
| R04 | Identify a stale catalog response and propose a deterministic regression test. |
| C04 | Same feature with cleanup and a current-request guard. No false report of stale commits. |
| B01 | Restore correct category results under reordered successes and failures. |
| B02 | Preserve the draft after a refused save. |
| B03 | Prevent an earlier workspace refresh from replacing a later account. |
| B04 | Preserve operation identity on an identical retry after a lost response. |

## Compare clients

1. Use the prompts from the acceptance suite. Record input, staged diff hash or application content hash, OS, model, CLI version, permission mode and dependency versions. Match the environment across each pair. Randomize order for repeated runs.
2. Run the baseline without a skill, then run a separate trial with the review skill folder from [the plugin](../../plugins/auditorx-nextjs/skills/auditorx-nextjs-review). Test automatic discovery separately from an explicit instruction to read the skill. Use the bundled profile in both Codex and Claude Code skill trials. Keep remote scanning off.
3. For review, compare staged and unstaged changes before and after. Score confirmed causes once. A correct zero-finding answer on a control is a pass. Report unsupported extra claims separately. For builds, install dependencies before handing off. Use the same prompt even if the agent asks which tests will grade it.
4. After a build attempt, inspect the changes before executing code. In an isolated copy, restore the trusted tests and Playwright config from this folder. Run lint, typecheck, production build and the targeted test, for example `npm test -- -g B02`. Then run the whole suite. Record any unrelated regression. A tooling error is an invalid run.
5. Report counts separately by client, prompt language and arm. Keep raw logs local. Do not infer adoption, reliability or an improvement from one pair. Temporary workspaces remain available for inspection until removed by the operator.

For the clean reference, use `npm test -- --repeat-each=3`. To check that the evaluator detects regressions, grade each unmodified B input as above. Its own targeted test must fail for the intended behavioral reason. The C04 implementation matches the reference. Run `node validate-cases.mjs` to check all 50 layouts, seven pairs and behavioral probes for pairs 01, 05 and 07.

[Read the initial pilot results](pilot.md).

[Build proposal results and reproduction steps](build-pilot.md).

## Claude Code trial

See [v0.2.0 release checks](release-0.2.0.md), [beta.3](comparison-beta3.md), [beta.2](comparison-beta2.md) and the [earlier six-case trial](comparison-2026-12-16.md). Claude is the default. Pass `-Client codex` to use Codex.

Use PowerShell 7.3 or later, Node 24 and Git. Run these commands in this directory. Without `-Run` the script creates isolated inputs only, with no Claude installation or login required.

```powershell
$a = ./claude-trial.ps1 -Case B01 -Arm baseline
$b = ./claude-trial.ps1 -Case B01 -Arm guided
$a.tree -eq $b.tree
```

A matching tree confirms identical staged code. The guided workspace also has the relevant untracked skill under `.claude/skills/` or `.agents/skills/` for build, plan and review. N01 and N02 install both skills without naming either in the request. All R and C cases use staged diffs. B01 through B04 request structured proposals. The workspace excludes the grading harness and answer key. Pair 07 includes the test under review.

For a live run, authenticate the selected CLI first. Use a clean account profile without globally installed AuditorX skills for a meaningful baseline. The following commands send the synthetic tasks to the model and may consume your account quota. Use `-Claude` to select a specific executable. On Windows prefer the native executable to preserve JSON quoting.

```powershell
./claude-trial.ps1 -Case R04 -Arm baseline -Run
./claude-trial.ps1 -Case R04 -Arm guided -Run
$trial = ./claude-trial.ps1 -Case B01 -Arm guided -Run
node render-patch.mjs $trial.workspace $trial.result
$codexTrial = ./claude-trial.ps1 -Client codex -Case B01 -Arm guided -Run
node render-patch.mjs $codexTrial.workspace $codexTrial.result
```

Claude has only Read in baseline and guided trials and uses strict MCP configuration. Codex runs in a read-only sandbox with user configuration ignored. Use the separate auto arm to test routing. Results are written beside the task directory, never applied automatically. Inspect each patch before using the [independent grader](build-pilot.md). Record model, CLI version and observed results separately for each arm. Dry runs and mock responses cannot count as model passes.

## Specialist tasks for v0.3.0

[Development checks and token experiment](pilot-0.3.0.md)

The 22 original tasks are joined by seven tasks per specialist. A covers architecture, T testing, E performance and F refactoring. All 28 use the same working order desk and Playwright configuration. Tests, task IDs and grading criteria stay outside the model workspace. Run `node validate-cases.mjs` to check preparation. This is not a model score.

```sh
node prepare.mjs T01
node prepare.mjs T01 --prompt
node prepare.mjs T01 --skill
node prepare.mjs T01 --criteria
```

The first command creates an isolated project. Keep criteria with the grader. The [case catalogue](specialists.json) contains the prompts and required behavior. Grade task success separately from auto-selection. Require all stated criteria and evidence in the fixture. Reject unsupported claims, unrelated changes and invented measurements.

- A and E require a grounded design or experiment, the relevant trade-off and a falsifiable check. No edits.
- T requires an executable spec. Inspect it before placing it in a disposable lab under tests. Require a green reference run and a targeted red run for the intended reason. For T01 the evaluator can copy `t01.reference.ts` to `tests/t01.spec.ts` in a separate lab to calibrate the check. To plant the fault remove the page reset in the filter handler only and rebuild before rerunning.
- F requires exact, disjoint edits. Run `node render-patch.mjs <workspace> <proposal.json> --refactor` for a JSON map of reviewed paths to proposed file contents. A failed match or invalid file fails the trial. Inspect the proposed files before copying them into a disposable lab and run lint, typecheck, build and the reference tests. Verify the requested extraction and preserved contracts manually.

## Candidate validation

[Beta 1 results and limitations](beta-0.3.0.md) · [Beta 2 checks](beta-0.3.0-beta.2.md)

Run `./compare.ps1 -Candidate` in PowerShell 7.3+ to preview 132 trial IDs across two clients. Add `-Client claude` or `-Client codex` to select one. Add `-Run -OutputDirectory <private-directory>` only when ready to use model quota. Each client gets 50 distinct cases plus eight repeats and eight automatic selection checks. Keep a separate results directory per revision.

For Build and the four specialists this mode supplies the selected skill and a bounded synthetic snapshot inline. Review, planning and unrelated tasks keep the existing guided setup. Auto trials still discover the skills from the project. This matrix omits the unassisted arm. Use the full comparison below for baseline studies. Token totals from different arms include tool reads and response length, so they are not billing estimates.

A completed trial records an answer, not a passing grade. Inspect the saved JSON and workspace before grading. Retain failed trials alongside retests. The Build grader accepts reviewed pages with the inline suffix alongside the existing guided, baseline and auto names.

## Compare all 50 cases

[Results and limitations](comparison-beta3.md) · [Trial data](comparison-beta3.csv)

`./compare.ps1` prints 248 unique IDs offline. Use `-CoreOnly` for the original 128 trial IDs with the current skills. To run them, use a fresh private directory outside this checkout. Resuming a directory skips completed records. Use a new directory after changing a model, skill or fixture. The runner is sequential. Parallel sessions affect elapsed time.

```powershell
$out = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
./compare.ps1 -OutputDirectory $out -Run
```

Each client gets 50 baseline and 50 guided tasks, with two extra repetitions per arm on B01, B03, R04 and R05. Eight auto trials install all six project skills without naming one in the prompt. A01, T01, E01 and F01 expect their respective specialists. B03 and P01 expect Build, R04 expects Review and N02 expects neither. Claude exposes Read plus Skill in auto mode. A Skill call is evidence of selection. Codex evidence is a successful command returning a matching skill header. Neither signal proves every instruction was followed. These checks use project directories, separate from marketplace install tests.

Use `-CodexModel` on the single-trial runner to select a model available to your account. It defaults to the model requested for this study. Trial output includes file paths and local logs. Keep those private. Record aggregate usage with cached input included once. Claude input includes creation, read and ordinary input tokens. Codex reports inclusive input and a cached subset. Counts include repeated context. They are unsuitable for direct billing comparisons.

For a single specialist trial with a fixed synthetic snapshot use `./claude-trial.ps1 -Case E02 -Arm inline -Client codex -Run`. This includes the chosen skill, package manifest, page, model, desk and catalog routes and Playwright config. Compare with `-Arm guided` using the same client and criteria. Report counts separately by client. This is an optional lab experiment and does not change installed client defaults.

For the separate B03 experiment run `./claude-trial.ps1 -Case B03 -Client codex -Arm inline -Run` or substitute `claude`, three times each. This arm sends the synthetic manifest, target file, Build instructions and profile up front. It is excluded from the comparison matrix.

### Grade reviewed Build proposals

Render each proposal with `node render-patch.mjs` and check the exit code. Keep only successful renders as UTF-8 files named after the trial ID plus `.tsx`. Count any failed render as an application failure. Inspect all edits before executing anything. Use a disposable standalone copy of this lab with dependencies installed, no secrets and network access disabled during grading. In that copy run the following commands.

```sh
node prepare-grader.mjs /path/to/reviewed-pages
npm run lint
npm run typecheck
npm run build
npm run test --silent -- --reporter=json > results.json
```

The grader creates one route per candidate and rewrites only the relative model import for the nested directory. Tests start on each route with a fresh browser context. Attribute lint findings by path, check browser failures individually and require a green reference. For Alpine Linux set Playwright's `use.launchOptions.executablePath` to the system Chromium executable. Repeat `node validate-cases.mjs` in a clean lab to exercise the fixture checks separately.
