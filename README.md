![AuditorX by I Progress X — Next.js skills for Codex and Claude Code](docs/media/auditorx-banner.png)

# AuditorX by I Progress X

[![Public Beta v0.3.0-beta.2](https://img.shields.io/badge/Public_Beta-v0.3.0--beta.2-7947FF)](https://github.com/thananan-ipx/AuditorX/releases/tag/v0.3.0-beta.2)
[![Stable v0.2.0](https://img.shields.io/badge/stable-v0.2.0-255CFF)](https://github.com/thananan-ipx/AuditorX/releases/tag/v0.2.0)
![Next.js App Router](https://img.shields.io/badge/Next.js-App_Router-071A3D)
[![Codex](https://img.shields.io/badge/AI-Codex-007A70)](#public-beta)
[![Claude Code](https://img.shields.io/badge/AI-Claude_Code-AB482B)](#public-beta)

**English** · [ภาษาไทย](README.th.md) · [Product page](https://iprogressx.co.th/en/auditorx) · [Launch kit](docs/launch.md)

**v0.3.0 Public Beta brings six Next.js App Router skills to Codex and Claude Code.** Built by [I Progress X](https://iprogressx.co.th/en) with bundled rules. No AuditorX account or MCP server is required.

**[Download beta ZIP](https://github.com/thananan-ipx/AuditorX/releases/download/v0.3.0-beta.2/AuditorX-Nextjs-v0.3.0-beta.2.zip)** · [Install the beta](#public-beta) · [Stable v0.2.0](#quick-start)

## Choose a skill

A shopper switches from Books to Games. The games appear, then a delayed response replaces them with books. Here’s how each skill can help with the same catalog.

| Skill | Example task |
| --- | --- |
| **Architecture** | Decide which catalog data belongs on the server and which interactions need client state. |
| **Build** | Implement category switching with loading, empty and retry states. |
| **Review** | Review a diff for a late Books response that could replace the Games list. |
| **Testing** | Write a Playwright test that returns Games first, then Books, and checks that Games stays visible. |
| **Performance** | Measure time from category selection to visible products. Compare cold and warm loads. |
| **Refactor** | Extract the loading logic into a hook while preserving cancellation, retry and error handling. |

## Public Beta

1. [Download v0.3.0-beta.2](https://github.com/thananan-ipx/AuditorX/releases/download/v0.3.0-beta.2/AuditorX-Nextjs-v0.3.0-beta.2.zip) and extract the entire ZIP to a permanent location.
2. Open a terminal in the folder containing the README and the hidden `.agents` and `.claude-plugin` directories. Use a separate profile if the `auditorx` marketplace is already installed.
3. Run the commands for your client, then start a new session in your Next.js project.

**Codex**

```sh
codex plugin marketplace add .
codex plugin add auditorx-nextjs@auditorx
```

**Claude Code · PowerShell**

```powershell
claude plugin marketplace add (Get-Location).Path
claude plugin install auditorx-nextjs@auditorx
```

For Bash or Zsh, use `claude plugin marketplace add "$PWD"` for the first command.

[Prompts for all six skills](docs/launch.md#prompts) · [Beta release](https://github.com/thananan-ipx/AuditorX/releases/tag/v0.3.0-beta.2) · [Validation report](https://github.com/thananan-ipx/AuditorX/blob/v0.3.0-beta.2/benchmarks/orders/beta-0.3.0-beta.2.md)

Beta 2 was checked on Windows with one synthetic task per skill in each CLI. One of three Codex Performance runs overstated a cause before timing. Beta 2 did not repeat the [50-task checks from Beta 1](https://github.com/thananan-ipx/AuditorX/blob/v0.3.0-beta.2/benchmarks/orders/beta-0.3.0.md), which also covered automatic skill selection. Verify changes in your own project.

## Quick start

**Stable v0.2.0 includes Build and Review only.** The following GitHub commands install from `main`. To pin the stable version, use the [stable ZIP](https://github.com/thananan-ipx/AuditorX/releases/download/v0.2.0/AuditorX-Nextjs-v0.2.0.zip).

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

## Stable validation and safe use

- Both guided clients passed 22 synthetic cases each, including 14 review cases. Model behavior varies across projects.
- A proposed fix can still let a delayed response overwrite the current account’s data. Test account changes with a pending request and run lint, type checks and browser tests.
- Token usage varies with context and tool calls. See [release results and limitations](benchmarks/orders/release-0.2.0.md) and [reproduction guide](benchmarks/orders/README.md).

[Report a bug, share feedback or request a feature](https://github.com/thananan-ipx/AuditorX/issues/new/choose). Use synthetic examples. Omit credentials, customer information, private source and raw logs.

## Privacy and rollback

AuditorX can review locally with bundled rules. Your AI provider still processes the context you share. A configured MCP server may supply standards. Asking for scan status does not authorize uploading files. Keep client confirmations enabled and restrict scan permissions at the server.

To return to Stable, uninstall the beta in the test profile and reopen your stable profile, or [install Stable](#quick-start) in a fresh profile.

## Uninstall

Run `codex plugin remove auditorx-nextjs@auditorx` or `claude plugin uninstall auditorx-nextjs@auditorx`. Restart your client.
