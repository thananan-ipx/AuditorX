![AuditorX by I Progress X — Next.js skills for Codex and Claude Code](docs/media/auditorx-banner.png)

# AuditorX by I Progress X

[![Stable v0.2.0](https://img.shields.io/badge/stable-v0.2.0-255CFF)](https://github.com/thananan-ipx/AuditorX/releases/tag/v0.2.0)
![Next.js App Router](https://img.shields.io/badge/Next.js-App_Router-071A3D)
[![Codex](https://img.shields.io/badge/AI-Codex-007A70)](#codex)
[![Claude Code](https://img.shields.io/badge/AI-Claude_Code-AB482B)](#claude-code)

**English** · [ภาษาไทย](README.th.md) · [Product page](https://iprogressx.co.th/en/auditorx) · [Download v0.2.0](https://github.com/thananan-ipx/AuditorX/releases/download/v0.2.0/AuditorX-Nextjs-v0.2.0.zip) · [Launch kit](docs/launch.md)

**Review Next.js changes before opening a PR.** These skills from [I Progress X (IPX)](https://iprogressx.co.th/en) work in Codex and Claude Code with bundled rules. No AuditorX account or MCP server is required.

- **Review** asks the assistant to identify a line, explain the user impact and suggest a regression test.
- **Build** helps plan a change and implement it on a separate branch. Check the diff and run tests before merging.

[Install for Codex](#codex) · [Install for Claude Code](#claude-code)

### Try v0.3.0-beta.2

The beta adds **Architecture** for boundary decisions, **Testing** for regressions, **Performance** for measurement and **Refactor** for behavior-preserving changes. Beta 2 asks every answer to name the rules it used. [Install from the beta ZIP](docs/nextjs-beta.md) or [try this checkout](plugins/auditorx-nextjs/README.md). The marketplace commands below follow stable v0.2.0.

## Demo — the request that finished last

A shopper switches from Books to Games. Games appear briefly, then books replace them. In the [sample diff](plugins/auditorx-nextjs/examples/catalog-picker.diff#L18), line 13 of the new file calls `setItems` even when the shopper has moved on.

**Example fix** — give each run of `useEffect` its own `current` flag.

```diff
 useEffect(() => {
+  let current = true;
   fetch("/api/catalog?category=" + encodeURIComponent(category))
     .then((response) => response.json())
-    .then((data: { items: string[] }) => setItems(data.items));
+    .then((data: { items: string[] }) => {
+      if (current) setItems(data.items);
+    });
+  return () => { current = false; };
 }, [category]);
```

**Test it** by returning Games first, then Books. The game should still be visible. [Save the simulation](https://raw.githubusercontent.com/thananan-ipx/AuditorX/main/docs/nextjs-demo-en.html) as HTML, open it locally and click **Switch categories**. It runs without AI calls.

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

- Both guided clients passed 22 synthetic cases each, including 14 review cases. Model behavior varies across projects.
- A proposed fix can still let a delayed response overwrite the current account’s data. Test account changes with a pending request and run lint, type checks and browser tests.
- Token usage varies with context and tool calls. See [release results and limitations](benchmarks/orders/release-0.2.0.md) and [reproduction guide](benchmarks/orders/README.md).

[Report a bug, share feedback or request a feature](https://github.com/thananan-ipx/AuditorX/issues/new/choose). Use synthetic examples. Omit credentials, customer information, private source and raw logs.

## Privacy and rollback

AuditorX can review locally with bundled rules. Your AI provider still processes the context you share. A configured MCP server may supply standards. Asking for scan status does not authorize uploading files. Keep client confirmations enabled and restrict scan permissions at the server.

To roll back, uninstall, then use the [v0.1.0 Codex release](https://github.com/thananan-ipx/AuditorX/releases/tag/v0.1.0) or a previously verified ZIP in a separate profile.

## Uninstall

Run `codex plugin remove auditorx-nextjs@auditorx` or `claude plugin uninstall auditorx-nextjs@auditorx`. Restart your client.
