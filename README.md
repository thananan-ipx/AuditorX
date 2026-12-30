# AuditorX Next.js Skills

Developed by **[I Progress X (IPX)](https://iprogressx.co.th/en)** · พัฒนาโดย **ไอ โปรเกรส เอ็กซ์**

**Stable · v0.2.0** for Codex and Claude Code. Review staged Next.js App Router changes, plan features and test fixes with the bundled public profile. No AuditorX account or MCP server is required.

[About AuditorX](https://iprogressx.co.th/en/auditorx) · [รู้จัก AuditorX](https://iprogressx.co.th/th/auditorx) · [Download v0.2.0 ZIP](https://github.com/thananan-ipx/AuditorX/releases/download/v0.2.0/AuditorX-Nextjs-v0.2.0.zip) · [Give feedback](https://github.com/thananan-ipx/AuditorX/issues/new/choose) · [Previous v0.1.0 for Codex](https://github.com/thananan-ipx/AuditorX/releases/tag/v0.1.0)

| Skill | Status | What to try |
| --- | --- | --- |
| Review | Stable | Check a staged diff for regressions. Ask for a location, impact, fix and test. |
| Build | Stable | Start with a plan. Use a separate branch for edits and verify the diff before merging. |

[คู่มือเดโมภาษาไทย](docs/nextjs-launch-th.md) · [ตัวอย่างจำลองแบบออฟไลน์](docs/nextjs-demo-th.html) (download and open locally)

## Quick start

Choose your CLI. The GitHub commands below follow the default branch. To keep this exact version, extract the ZIP to a permanent folder and follow its README. If a marketplace named `auditorx` already exists, use a separate test profile.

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

## Validation and safe use

- Both guided clients passed all 14 synthetic review cases. Model behavior varies across projects.
- A proposed fix can still let a delayed response overwrite the current account’s data. Test account changes with a pending request and run lint, type checks and browser tests.
- Token usage varies with context and tool calls. See [release results and limitations](benchmarks/orders/release-0.2.0.md) and [reproduction guide](benchmarks/orders/README.md).

[Report a bug, share feedback or request a feature](https://github.com/thananan-ipx/AuditorX/issues/new/choose). Use synthetic examples. Omit credentials, customer information, private source and raw logs.

## Privacy and rollback

AuditorX can review locally with bundled rules. Your AI provider still processes the context you share. A configured MCP server may supply standards. Asking for scan status does not authorize uploading files. Keep client confirmations enabled and restrict scan permissions at the server.

To roll back, uninstall, then use the [v0.1.0 Codex release](https://github.com/thananan-ipx/AuditorX/releases/tag/v0.1.0) or a previously verified ZIP in a separate profile.

## Uninstall

Run `codex plugin remove auditorx-nextjs@auditorx` or `claude plugin uninstall auditorx-nextjs@auditorx`. Restart your client.
