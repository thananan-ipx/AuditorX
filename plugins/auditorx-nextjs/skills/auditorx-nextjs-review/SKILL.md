---
name: auditorx-nextjs-review
description: Review or plan Next.js App Router changes using the public AuditorX profile. Use for changed files, staged diffs, and branch comparisons in Next.js projects.
---

# AuditorX Next.js review

1. Establish the requested scope. For working-tree review, inspect staged, unstaged, and relevant untracked files. For a branch or commit, use the comparison the user requests. Follow the repository's instructions and installed Next.js version. Keep a review read-only unless the user asks for edits.
2. If AuditorX MCP is connected, call `get_nextjs_standards` with `{"profile":"public"}`. If the tool is unavailable, fails, or returns a different profile, read [the bundled public checklist](references/public-profile.json). Record the source and revision used. This step requires no source files.
3. Read the diff and enough surrounding code to verify an issue. Apply relevant rule IDs and trace the changed behavior through its normal entry point. Check async selection, authentication, loading or error states, and tests where the diff changes those behaviors. Use the target project's configured lint, typecheck, and tests when relevant and available.
4. When the user requests an AuditorX scan, pass the selected changed files and the owning `package.json` to `check_code`. Exclude credentials and environment files. Use `get_scan_results` if the job is still queued or running. Report scanner results and manual checklist findings with their respective sources.
5. Report verified issues in priority order with file and line, rule ID, observed impact, and a concrete fix. State coverage gaps and any checks actually run. If no issue is supported by the diff and surrounding code, say so.
