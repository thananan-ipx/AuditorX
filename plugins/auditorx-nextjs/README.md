# AuditorX Next.js Skill v0.1

Review a Next.js App Router diff in Codex and get findings with a file, line, rule ID, and suggested fix. The plugin includes the public AuditorX checklist v1.0.0 for use before connecting an AuditorX account.

## Install in Codex

With Codex CLI and Git installed, run these commands to install from the v0.1 branch.

```sh
codex plugin marketplace add thananan-ipx/AuditorX --ref codex/nextjs-skill-v0.1
codex plugin add auditorx-nextjs@auditorx
```

In a local checkout of this package, use `codex plugin marketplace add .` from the repository root, followed by the same install command. You can also select AuditorX Next.js in `/plugins` after adding the marketplace.

Start a new Codex session in your Next.js project and enter this prompt.

> $auditorx-nextjs:auditorx-nextjs-review Review my staged Next.js changes. Report findings with file, line, rule ID, and a concrete fix. Leave the code as-is.

## Try the example diff

Open the AuditorX checkout in Codex or download [the example diff](examples/catalog-picker.diff) to your working directory. Ask Codex to review the diff without applying it.

> $auditorx-nextjs:auditorx-nextjs-review Review `catalog-picker.diff` using the public profile. Report the highest-impact verified finding and a regression test. Leave the code as-is.

When running from the AuditorX root, use `plugins/auditorx-nextjs/examples/catalog-picker.diff` in the prompt. A supported finding is `app/catalog/category-picker.tsx:13` under `request-lifecycle`. A slow response for Books can replace the results for Games after the user switches categories. Cancel superseded requests and guard writes from stale responses. In the regression test, resolve Games first and Books last, then assert that Games remains visible.

## Connect AuditorX MCP

If you have an AuditorX instance with MCP enabled, enter its actual MCP URL in the following commands.

```sh
codex mcp add auditorx --url https://YOUR-AUDITORX-HOST/mcp
codex mcp login auditorx
```

Start a new Codex session after approving the connection with your AuditorX account. The skill requests `get_nextjs_standards` with `{"profile":"public"}` and falls back to its bundled copy when the tool is unavailable. To request a scan of selected files, include that in your prompt. The scan sends those files to the instance you configured.
