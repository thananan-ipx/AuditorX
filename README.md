# AuditorX Next.js Skills

**Public beta · v0.2.0-beta.3** for Codex and Claude Code. Review staged Next.js App Router changes, plan features and test fixes with the bundled public profile. No AuditorX account or MCP server is required.

[Download the beta ZIP](https://github.com/thananan-ipx/AuditorX/releases/download/v0.2.0-beta.3/AuditorX-Nextjs-v0.2.0-beta.3.zip) · [Give feedback](https://github.com/thananan-ipx/AuditorX/issues/new/choose) · [Stable v0.1.0 for Codex](https://github.com/thananan-ipx/AuditorX/releases/tag/v0.1.0)

| Skill | Status | What to try |
| --- | --- | --- |
| Review | Beta | Check a staged diff for regressions. Ask for a location, impact, fix and test. |
| Build | Experimental | Start with a plan. Use a separate branch for edits and verify the diff before merging. |

[คู่มือเดโมภาษาไทย](docs/nextjs-launch-th.md) · [ตัวอย่างจำลองแบบออฟไลน์](docs/nextjs-demo-th.html) (download and open locally)

## Quick start

Choose your CLI. The GitHub commands below follow the default branch. To keep this exact beta, extract the ZIP to a permanent folder and follow its README. If a marketplace named `auditorx` already exists, use a separate test profile.

### Codex

```sh
codex plugin marketplace add thananan-ipx/AuditorX
codex plugin add auditorx-nextjs@auditorx
```

Open a new session in a Next.js project with staged changes.

```text
$auditorx-nextjs:auditorx-nextjs-review Review the staged diff. Give file, line, impact and a regression test. Leave files unchanged.
```

### Claude Code

```sh
claude plugin marketplace add thananan-ipx/AuditorX
claude plugin install auditorx-nextjs@auditorx
```

Open a new session in your project.

```text
/auditorx-nextjs:auditorx-nextjs-review Review the staged diff. Give file, line, impact and a regression test. Leave files unchanged.
```

### Try planning

Ask either assistant to “Plan a fix for losing an order draft after a failed save. Include a retry test. Do not edit files.” See [explicit Build prompts, sample diff and optional MCP setup](plugins/auditorx-nextjs/README.md).

## What to check during the beta

- Both guided clients passed all 14 synthetic review cases. Model behavior varies across projects.
- A proposed fix can still let a delayed response overwrite the current account’s data. Test account changes with a pending request and run lint, type checks and browser tests.
- The guided runs used more tokens than the baseline. See the [full results](benchmarks/orders/comparison-beta3.md) and [reproduction guide](benchmarks/orders/README.md).

[Report a bug, share feedback or request a feature](https://github.com/thananan-ipx/AuditorX/issues/new/choose). Use synthetic examples. Omit credentials, customer information, private source and raw logs.

## Uninstall

Run `codex plugin remove auditorx-nextjs@auditorx` or `claude plugin uninstall auditorx-nextjs@auditorx`. Restart your client.
