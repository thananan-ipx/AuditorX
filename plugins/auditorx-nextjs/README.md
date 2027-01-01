# AuditorX Next.js skills

The v0.3.0-beta.2 package contains six independent skills for Next.js App Router. Each bundles public profile 1.0.0. The stable v0.2.0 release contains Build and Review.

| Task | Skill | Effect |
| --- | --- | --- |
| Plan a change | auditorx-nextjs-build | Returns the design, affected files and acceptance checks. A plan-only request stops before edits. |
| Create or fix | auditorx-nextjs-build | Edits within the requested scope, checks the result and reports gaps. |
| Review a diff | auditorx-nextjs-review | Reports verified issues and proposed fixes. |
| Design boundaries | auditorx-nextjs-architecture | Compares options and maps server, client and state ownership. |
| Write or debug tests | auditorx-nextjs-testing | Defines a failure and verifies the regression. |
| Diagnose slow paths | auditorx-nextjs-performance | Separates measurements from hypotheses. |
| Restructure existing code | auditorx-nextjs-refactor | Preserves behavior and checks the focused diff. |

Use one skill for the main task. For example, choose Build for a feature with tests and Testing for a standalone regression. Use Architecture for structural decisions and Performance for a measurement plan. For a staged diff use Review. The four specialists work locally without AuditorX MCP.

## Try a local copy in Codex

From the repository root in a clean Codex profile, run these commands. If you already have a GitHub marketplace named auditorx, use a separate test profile to avoid changing it.

```sh
codex plugin marketplace add .
codex plugin add auditorx-nextjs@auditorx
```

Start a new Codex session in your Next.js project. Choose one of these prompts.

> $auditorx-nextjs:auditorx-nextjs-build Plan a product selector that remains correct when users switch categories quickly. Leave files unchanged.

> $auditorx-nextjs:auditorx-nextjs-build Fix the order form so a failed save preserves the draft. Add a regression test and check the resulting diff.

```text
$auditorx-nextjs:auditorx-nextjs-architecture Compare state ownership options for order drafts. Design only.
$auditorx-nextjs:auditorx-nextjs-testing Write a regression for filtering orders from page two.
$auditorx-nextjs:auditorx-nextjs-performance Plan how to measure initial JS before splitting the order editor.
$auditorx-nextjs:auditorx-nextjs-refactor Extract order filtering without changing search or pagination.
```

> $auditorx-nextjs:auditorx-nextjs-review Review my staged Next.js changes. Report findings with file, line, rule ID and a concrete fix. Leave the code as-is.

## Try a local copy in Claude Code

Use a separate test profile if the auditorx marketplace is already configured. From the repository root, run the following in PowerShell. Use `"$PWD"` instead of `(Get-Location).Path` in a POSIX shell.

```powershell
claude plugin marketplace add (Get-Location).Path
claude plugin install auditorx-nextjs@auditorx
claude plugin details auditorx-nextjs@auditorx
```

Open a new Claude Code session in your Next.js project. Try one request at a time.

```text
/auditorx-nextjs:auditorx-nextjs-build Plan an order form with recoverable failures. Do not edit files.
/auditorx-nextjs:auditorx-nextjs-build Fix the failed save so users can retry without losing their draft. Add a regression test.
/auditorx-nextjs:auditorx-nextjs-architecture Compare state ownership options for order drafts. Design only.
/auditorx-nextjs:auditorx-nextjs-testing Write a regression for filtering orders from page two.
/auditorx-nextjs:auditorx-nextjs-performance Plan how to measure initial JS before splitting the order editor.
/auditorx-nextjs:auditorx-nextjs-refactor Extract order filtering without changing search or pagination.
/auditorx-nextjs:auditorx-nextjs-review Review the staged diff. Give changed lines, impact and a test. Leave files unchanged.
```

To install from GitHub on a clean profile, run these commands. The v0.1.0 tag supports Codex only.

```text
claude plugin marketplace add thananan-ipx/AuditorX
claude plugin install auditorx-nextjs@auditorx
```

For a project-only trial without the plugin, place each full [skill folder](skills) under `.claude/skills/` and use `/auditorx-nextjs-build` or `/auditorx-nextjs-review`. Choose one installation method to avoid duplicate discovery. Remove copied folders to undo a manual install. For the marketplace method, run `claude plugin uninstall auditorx-nextjs@auditorx`. Remove the marketplace with `claude plugin marketplace remove auditorx` only if it is no longer needed.

See [Claude Code marketplace documentation](https://code.claude.com/docs/en/plugin-marketplaces) for distribution options. Local installation and skill inventory were checked with Claude Code 2.1.358. The [release validation](https://github.com/thananan-ipx/AuditorX/blob/v0.2.0/benchmarks/orders/release-0.2.0.md) tested explicit skill instructions in Claude Code and Codex.

Install the published Codex package

The default branch supplies the public package. Check the installed version before requesting Build.

```sh
codex plugin marketplace add thananan-ipx/AuditorX
codex plugin add auditorx-nextjs@auditorx
```

## Maintaining the public rules

The editable checklist and standards are in [the review references](skills/auditorx-nextjs-review/references). Run `node scripts/check-skills.mjs --sync` from the repository root after editing those files. Commit the synchronized copies together. Run `node scripts/check-skills.mjs` without arguments to check for drift. Each skill works independently. See [Order Lab](https://github.com/thananan-ipx/AuditorX/blob/v0.2.0/benchmarks/orders/README.md) for the independent tests.

Try the example diff

Open the AuditorX checkout in Codex or download [the example diff](examples/catalog-picker.diff) to your working directory. Ask Codex to review the diff without applying it.

> $auditorx-nextjs:auditorx-nextjs-review Review `catalog-picker.diff` using the public profile. Report the highest-impact verified finding and a regression test. Leave the code as-is.

When running from the AuditorX root, use `plugins/auditorx-nextjs/examples/catalog-picker.diff` in the prompt. A supported finding is `app/catalog/category-picker.tsx:13` under `request-lifecycle`. A slow response for Books can replace the results for Games after the user switches categories. Cancel superseded requests and guard writes from stale responses. In the regression test, resolve Games first and Books last, then assert that Games remains visible.

## Rules named in each answer

Every answer should end with the profile, its revision and the rule IDs that shaped it, such as `public 1.0.0: request-lifecycle`. Review findings each carry their own ID. If a rules line is missing, ask for it.

The skills also describe an optional server named `auditorx-pro` for project standards and local scan reports. It is a private pilot and is not part of this package. Skills use it only when you ask for Pro or project standards and the server is connected. Otherwise they use the bundled public profile.

## Connect AuditorX MCP

If you have an AuditorX instance with MCP enabled, enter its actual MCP URL in the following commands.

```sh
codex mcp add auditorx --url https://YOUR-AUDITORX-HOST/mcp
codex mcp login auditorx
```

Start a new Codex session after approving the connection with your AuditorX account. The Review skill requests `get_nextjs_standards` with `{"profile":"public"}` and falls back to its bundled copy when the tool is unavailable. To request a scan of selected files, include that in your prompt. The scan sends those files to the instance you configured.
