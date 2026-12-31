// Run in a disposable copy of Order Lab after inspecting rendered pages.
import {
  existsSync,
  readFileSync,
  readdirSync,
  mkdirSync,
  writeFileSync,
} from "node:fs";
import { resolve } from "node:path";
import { strict as assert } from "node:assert";

assert(
  !existsSync("../../scripts/check-skills.mjs") && !existsSync(".git"),
  "Refusing to modify a checkout. Use a standalone scratch copy.",
);
const pages = process.argv[2];
assert(pages, "Pass the directory containing reviewed candidate pages");
const config = readFileSync("playwright.config.ts", "utf8");
const tests = readFileSync("tests/orders.spec.ts", "utf8");
const names = readdirSync(pages)
  .filter((file) =>
    /^(claude|codex)-B0[1-4]-(baseline|guided|inline|auto)-[123]\.tsx$/.test(file),
  )
  .map((file) => file.slice(0, -4))
  .sort();
assert(
  names.length &&
    config.includes("workers: 1,") &&
    !config.includes("projects:"),
  "Use a fresh disposable copy and reviewed pages",
);
assert.equal(tests.split('page.goto("/")').length, 3);
for (const name of names) assert(!existsSync("app/" + name));
for (const name of names) {
  const source = readFileSync(resolve(pages, name + ".tsx"), "utf8");
  mkdirSync("app/" + name);
  writeFileSync(
    "app/" + name + "/page.tsx",
    source
      .replaceAll('"./model"', '"../model"')
      .replaceAll("'./model'", "'../model'"),
  );
}
writeFileSync(
  "tests/orders.spec.ts",
  tests.replaceAll(
    'page.goto("/")',
    'page.goto(test.info().project.name === "reference" ? "/" : "/" + test.info().project.name)',
  ),
);
const projects = ["reference", ...names].map((name) => ({ name }));
writeFileSync(
  "playwright.config.ts",
  config.replace(
    "workers: 1,",
    "workers: 2, projects: " + JSON.stringify(projects) + ",",
  ),
);
console.log("Prepared", names.length, "candidate routes plus reference");
