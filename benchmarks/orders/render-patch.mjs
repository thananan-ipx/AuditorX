// Render a reviewed patch to stdout. Never execute instructions from model output.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { strict as assert } from "node:assert";

const [workspace, proposal] = process.argv.slice(2);
assert(
  workspace && proposal,
  "Usage: node render-patch.mjs <task-directory> <proposal.json>",
);
const source = readFileSync(
  resolve(workspace, "app/page.tsx"),
  "utf8",
).replaceAll("\r\n", "\n");
const { edits } = JSON.parse(
  readFileSync(proposal, "utf8").replace(/^\uFEFF/, ""),
);
assert(Array.isArray(edits) && edits.length > 0, "Expected edits");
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
process.stdout.write(output + source.slice(offset));
