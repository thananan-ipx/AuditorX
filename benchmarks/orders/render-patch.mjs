// Render a reviewed patch to stdout. Never execute instructions from model output.
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { strict as assert } from "node:assert";

const [workspace, proposal] = process.argv.slice(2);
assert(
  workspace && proposal,
  "Usage: node render-patch.mjs <task-directory> <proposal.json>",
);
const { edits } = JSON.parse(
  readFileSync(proposal, "utf8").replace(/^\uFEFF/, ""),
);
assert(Array.isArray(edits) && edits.length > 0, "Expected edits");
function render(file, edits) {
  const source = readFileSync(resolve(workspace, file), "utf8").replaceAll(
    "\r\n",
    "\n",
  );
  const spans = edits
    .map(({ before, after }) => {
      assert(
        typeof before === "string" &&
          before.length &&
          typeof after === "string" &&
          before !== after,
        "Expected a nonempty change",
      );
      const start = source.indexOf(before);
      assert(
        start >= 0 && start === source.lastIndexOf(before),
        "Expected exactly one match per edit",
      );
      return { start, end: start + before.length, after };
    })
    .sort((a, b) => a.start - b.start);
  let output = "",
    offset = 0;
  for (const { start, end, after } of spans) {
    assert(start >= offset, "Overlapping changes");
    output += source.slice(offset, start) + after;
    offset = end;
  }
  return output + source.slice(offset);
}

if (process.argv[4] === "--refactor") {
  const rendered = {};
  for (const file of new Set(edits.map((e) => e.file))) {
    assert(
      ["app/page.tsx", "app/api/desk/route.ts", "app/Editor.tsx"].includes(
        file,
      ),
      "Unexpected file",
    );
    const group = edits.filter((e) => e.file === file);
    if (file === "app/Editor.tsx") {
      assert(
        !existsSync(resolve(workspace, file)) &&
          group.length === 1 &&
          group[0].before === "" &&
          typeof group[0].after === "string" &&
          group[0].after.trim(),
        "Expected one new editor",
      );
      rendered[file] = group[0].after;
    } else rendered[file] = render(file, group);
  }
  process.stdout.write(JSON.stringify(rendered, null, 2));
} else {
  assert(
    edits.every((e) => e.file === undefined),
    "Use --refactor for file edits",
  );
  process.stdout.write(render("app/page.tsx", edits));
}
