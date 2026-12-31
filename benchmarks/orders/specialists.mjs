import { readFileSync } from "node:fs";
const cases = JSON.parse(
  readFileSync(new URL("./specialists.json", import.meta.url), "utf8"),
);
export const modes = {
  A: "architecture",
  T: "testing",
  E: "performance",
  F: "refactor",
};
const scopes = {
  A: "Design only. Do not edit files.",
  T: "Return a complete Playwright spec in your answer. Leave source unchanged.",
  E: "Give a measurement plan. Do not edit or claim unobserved results.",
  F: "Return structured edits and verification. For each edit specify file, exact unique before text and replacement after text. Use disjoint edits with LF line endings. Work within app/page.tsx or app/api/desk/route.ts. Leave files unchanged.",
};
export const specialists = new Map(
  cases.map(({ id, request, criteria }) => [
    id,
    {
      skill: "auditorx-nextjs-" + modes[id[0]],
      prompt:
        request +
        " " +
        scopes[id[0]] +
        (id === "F02"
          ? " For the new app/Editor.tsx file use empty before and complete after."
          : ""),
      criteria,
    },
  ]),
);
if (cases.length !== 28 || specialists.size !== cases.length)
  throw Error("Expected 28 distinct specialist tasks");
