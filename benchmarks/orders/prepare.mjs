import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { fixture } from "./review-fixtures.mjs";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { specialists } from "./specialists.mjs";
const root = fileURLToPath(new URL(".", import.meta.url));
const id = process.argv[2];
const specialist = specialists.get(id);
if (specialist && process.argv[3]) {
  const field = process.argv[3].slice(2);
  if (
    !["prompt", "criteria", "skill"].includes(field) ||
    process.argv[3] !== "--" + field
  )
    throw Error("Expected --prompt, --criteria or --skill");
  console.log(specialist[field]);
  process.exit(0);
}
if (!specialist && !/^(?:B0[1-4]|[RC]0[1-7]|[PN]0[12])$/.test(id))
  throw Error(
    "Expected B01-B04, R01-R07, C01-C07, P01-P02 N01-N02 or A/T/E/F01-07",
  );
const pair =
  /^[RC]/.test(id) && id.slice(1) !== "04"
    ? fixture(Number(id.slice(1)), id.startsWith("R"))
    : null;
const target = mkdtempSync(join(tmpdir(), "order-task-"));
if (!/^[RC]0[17]$/.test(id) && !id.startsWith("N"))
  for (const name of [
    "app",
    "package.json",
    "package-lock.json",
    "tsconfig.json",
    ".gitignore",
    "eslint.config.mjs",
  ])
    cpSync(join(root, name), join(target, name), { recursive: true });
if (specialist)
  cpSync(
    join(root, "playwright.config.ts"),
    join(target, "playwright.config.ts"),
  );
const page = join(target, "app/page.tsx");
const source = readFileSync(join(root, "app/page.tsx"), "utf8").replaceAll(
  "\r\n",
  "\n",
);
function change(original, search, replacement) {
  const result = original.replace(search, replacement);
  if (original === result) throw Error("Update fixture for " + id);
  return result;
}
let input = source;
if (id === "R04" || id === "B01") {
  input = change(
    source,
    /    let current = true;\n    const controller = new AbortController\(\);\n/,
    "",
  );
  input = change(input, ", { signal: controller.signal }", "");
  input = change(input, /if \(current\) /g, "");
  input = change(
    input,
    /    return \(\) => \{\n      current = false;\n      controller.abort\(\);\n    };\n/,
    "",
  );
}
if (id === "B02")
  input = change(
    source,
    "setFailed(true);",
    'setNote("");\n      setFailed(true);',
  );
if (id === "B03")
  input = change(
    source,
    "if (version === generation.current) setDesk(result);",
    "setDesk(result);",
  );
if (id === "B04")
  input = change(source, "if (intent.current.body !== body)", "if (body)");
const git = (...args) =>
  execFileSync("git", args, { cwd: target, stdio: "pipe" });
git("init", "-q");
const review = id === "R04" || id === "C04";
const before = review
  ? change(
      source,
      /    let current = true;[\s\S]*?    };\n  }, \[category, attempt\]\);/,
      "    const timer = setTimeout(() => setItems(catalog[category]), 0);\n    return () => clearTimeout(timer);\n  }, [category, attempt]);",
    )
  : input;
function materialize(files) {
  for (const [path, content] of Object.entries(files)) {
    const absolute = join(target, path);
    mkdirSync(dirname(absolute), { recursive: true });
    writeFileSync(absolute, content + "\n");
  }
}
if (pair) materialize(pair.files);
else if (id.startsWith("N")) materialize({ "README.md": "Project notes" });
else writeFileSync(page, before);
git("add", ".");
git(
  "-c",
  "user.name=Order Lab",
  "-c",
  "user.email=lab@example.invalid",
  "-c",
  "commit.gpgsign=false",
  "commit",
  "-qm",
  "Order desk",
);
if (pair) {
  materialize(pair.staged);
  git("add", ".");
  git("diff", "--cached", "--check");
} else if (review) {
  writeFileSync(page, input);
  git("add", "app/page.tsx");
  git("diff", "--cached", "--check");
}
console.log(target);
