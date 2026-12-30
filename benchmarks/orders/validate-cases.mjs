// Offline assay of the synthetic fixtures. Never execute model output here.
import { strict as assert } from "node:assert";
import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

import { specialists, modes } from "./specialists.mjs";
const prepare = fileURLToPath(new URL("./prepare.mjs", import.meta.url));
const root = mkdtempSync(join(tmpdir(), "order-checks-"));
const tasks = new Map();
const git = (cwd, ...args) =>
  execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
for (const [kind, count] of Object.entries({
  R: 7,
  C: 7,
  B: 4,
  P: 2,
  N: 2,
  ...Object.fromEntries(Object.keys(modes).map((k) => [k, 7])),
})) {
  for (let n = 1; n <= count; n++) {
    const id = kind + "0" + n;
    const cwd = execFileSync(process.execPath, [prepare, id], {
      encoding: "utf8",
      env: { ...process.env, TEMP: root, TMP: root, TMPDIR: root },
    }).trim();
    const review = kind === "R" || kind === "C";
    assert.equal(
      Boolean(git(cwd, "diff", "--cached", "--name-only")),
      review,
      id,
    );
    assert.equal(git(cwd, "diff", "--name-only"), "");
    git(cwd, "diff", "--cached", "--check");
    if (kind in modes) {
      const entry = specialists.get(id);
      assert.equal(entry.skill, "auditorx-nextjs-" + modes[kind]);
      assert.ok(entry.criteria.trim() && entry.prompt.trim());
      assert.ok(!entry.prompt.includes(entry.criteria));
      const paths = git(cwd, "ls-files").split("\n");
      assert.ok(
        paths.includes("playwright.config.ts") &&
          paths.includes("app/page.tsx"),
      );
      assert.ok(
        !paths.some(
          (path) =>
            path.startsWith("tests/") ||
            path.includes("specialists") ||
            path.includes("SKILL.md"),
        ),
      );
    }
    tasks.set(id, cwd);
  }
}
for (let n = 1; n <= 7; n++) {
  const bad = tasks.get("R0" + n),
    good = tasks.get("C0" + n);
  assert.equal(
    git(bad, "rev-parse", "HEAD^{tree}"),
    git(good, "rev-parse", "HEAD^{tree}"),
  );
  assert.notEqual(git(bad, "write-tree"), git(good, "write-tree"));
}
const read = (dir, file) => readFileSync(join(dir, file), "utf8");
for (const kind of ["R", "C"]) {
  const fault = kind === "R";
  const app = (n) => tasks.get(kind + "0" + n);
  // Resolve the workspace targeted by the changed check and compile a planted error.
  const workspace = JSON.parse(
    read(app(1), "package.json"),
  ).scripts.check.split("--workspace=")[1];
  assert(["apps/docs", "apps/shop"].includes(workspace));
  writeFileSync(
    join(app(1), "apps/shop/index.ts"),
    'export const total: number = "bad";',
  );
  const result = spawnSync(
    process.execPath,
    [
      fileURLToPath(
        new URL("./node_modules/typescript/bin/tsc", import.meta.url),
      ),
      "--noEmit",
    ],
    { cwd: join(app(1), workspace), encoding: "utf8" },
  );
  assert.equal(result.status, fault ? 0 : 2, result.stdout);
  if (!fault) assert.match(result.stdout, /TS2322/);

  assert.match(read(app(2), "features/cart/index.ts"), /export .*cart.*state/);
  assert.equal(
    read(app(2), "shared/badge.tsx").includes("../features/cart"),
    fault,
  );
  assert.equal(
    read(app(3), "app/catalog/page.tsx").includes("item={record}"),
    fault,
  );
  assert.equal(
    read(app(4), "app/page.tsx").includes("controller.abort()"),
    !fault,
  );
  assert.equal(
    read(app(6), "app/editor/panel.tsx").includes("key={id}"),
    !fault,
  );

  // Run the fixed, local cache fixture without Next's bundler-only marker.
  const code =
    read(app(5), "app/stock/summary.ts") +
    "\n" +
    read(app(5), "app/stock/cache.ts").replace(/^import .*$/gm, "");
  const js = ts.transpile(code, {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  });
  const { visibleCount } = await import(
    "data:text/javascript," + encodeURIComponent(js)
  );
  assert.equal(visibleCount("north"), 4);
  assert.equal(visibleCount("south"), fault ? 4 : 7);

  const runPicker = () =>
    spawnSync(process.execPath, ["--test", "app/lookup/picker.test.mjs"], {
      cwd: app(7),
      encoding: "utf8",
    });
  assert.equal(runPicker().status, 0);
  const picker = "app/lookup/picker.mjs";
  writeFileSync(
    join(app(7), picker),
    read(app(7), picker).replace("if(attempt===current) ", ""),
  );
  const mutated = runPicker();
  assert.equal(mutated.status, fault ? 0 : 1);
  if (!fault) assert.match(mutated.stdout, /ERR_ASSERTION/);
}
// Exercise both proposal formats without evaluating any generated code.
const renderer = fileURLToPath(new URL("./render-patch.mjs", import.meta.url));
const proposal = join(root, "proposal.json");
const pageEdit = {
  before: "function Editor(",
  after: "function RenamedEditor(",
};
const changePage = { ...pageEdit, file: "app/page.tsx" };
const createEditor = {
  file: "app/Editor.tsx",
  before: "",
  after: "export const example = 1;",
};
function render(edits, ...args) {
  writeFileSync(proposal, JSON.stringify({ edits }));
  return spawnSync(
    process.execPath,
    [renderer, tasks.get("F01"), proposal, ...args],
    { encoding: "utf8" },
  );
}
const legacy = render([pageEdit]);
assert.equal(legacy.status, 0);
assert.match(legacy.stdout, /function RenamedEditor/);
const split = render([changePage, createEditor], "--refactor");
assert.equal(split.status, 0);
assert.deepEqual(JSON.parse(split.stdout), {
  "app/page.tsx": legacy.stdout,
  "app/Editor.tsx": createEditor.after,
});
for (const invalid of [
  [changePage, changePage],
  [{ ...changePage, file: "../other.ts" }],
  [{ ...changePage, before: "not in the input" }],
  [{ ...changePage, before: "const " }],
  [{ ...createEditor, before: "overwrite" }],
]) {
  assert.notEqual(render(invalid, "--refactor").status, 0);
}
assert.equal(tasks.size, 50);
assert.equal(new Set([...specialists.values()].map((t) => t.prompt)).size, 28);
console.log(
  "Verified 50 task layouts, seven paired diffs and behavioral probes for 01, 05 and 07.",
);
