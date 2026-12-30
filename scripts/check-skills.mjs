import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { strict as assert } from "node:assert";

const plugin = new URL("../plugins/auditorx-nextjs/", import.meta.url);
const read = (path) =>
  readFileSync(new URL(path, plugin), "utf8").replaceAll("\r\n", "\n");
const json = (path) => JSON.parse(read(path));
const review = "skills/auditorx-nextjs-review/references/";
const modes = [
  "build",
  "review",
  "architecture",
  "testing",
  "performance",
  "refactor",
];
assert.deepEqual(
  readdirSync(new URL("skills/", plugin)).sort(),
  modes.map((m) => "auditorx-nextjs-" + m).sort(),
);
const sync = process.argv.includes("--sync");
const profile = json(review + "public-profile.json");
assert.equal(profile.profile, "public");
assert.equal(profile.framework, "Next.js App Router");
assert.match(profile.revision, /^\d+\.\d+\.\d+$/);
const ids = new Set(profile.rules.map((rule) => rule.id));
assert.equal(ids.size, profile.rules.length);
assert.ok(ids.size > 0);
for (const { id, guidance } of profile.rules) {
  assert.match(id, /^[a-z][a-z0-9-]+$/);
  assert.ok(guidance.trim());
  assert.ok(
    read(review + "engineering-standards.md")
      .split("\n")
      .includes("## " + id),
    id,
  );
}
for (const mode of modes) {
  const build = "skills/auditorx-nextjs-" + mode + "/references/";
  if (mode !== "review") {
    if (sync) mkdirSync(new URL(build, plugin), { recursive: true });
    for (const file of ["public-profile.json", "engineering-standards.md"]) {
      const source = read(review + file);
      if (sync) writeFileSync(new URL(build + file, plugin), source);
      assert.ok(
        read(build + file) === source,
        file + " differs. Run node scripts/check-skills.mjs --sync",
      );
    }
  }
  const name = "auditorx-nextjs-" + mode;
  const skill = read("skills/" + name + "/SKILL.md");
  assert.ok(skill.startsWith("---\nname: " + name + "\ndescription: "));
  assert.ok(
    skill.includes(profile.revision),
    name + ": stale profile revision",
  );
  assert.ok(skill.split("\n")[2].length < 200, name + ": long discovery text");
  if (["build", "review"].includes(mode))
    for (const id of ids)
      assert.ok(skill.includes(id), name + ": missing quick reference " + id);
  for (const file of ["public-profile.json", "engineering-standards.md"])
    assert.ok(
      skill.includes("](references/" + file + ")"),
      name + ": missing " + file,
    );
}
const manifest = json("plugin.json");
const compat = json(".codex-plugin/plugin.json");
for (const key of ["name", "description", "version"])
  assert.equal(manifest[key], compat[key], key);
assert.equal(compat.skills, "./skills/");
assert.deepEqual(manifest.extensions["com.openai"].interface, compat.interface);
const claude = json(".claude-plugin/plugin.json");
for (const key of ["name", "version", "description", "repository", "author"])
  assert.deepEqual(claude[key], manifest[key], "Claude manifest " + key);
const codexCatalog = json("../../.agents/plugins/marketplace.json");
const claudeCatalog = json("../../.claude-plugin/marketplace.json");
for (const catalog of [codexCatalog, claudeCatalog]) {
  assert.equal(catalog.name, "auditorx");
  const entries = catalog.plugins.filter((item) => item.name === manifest.name);
  assert.equal(
    entries.length,
    1,
    "Expected a single entry for " + manifest.name,
  );
  const [entry] = entries;
  const path = catalog === claudeCatalog ? entry.source : entry.source.path;
  assert.equal(path, "./plugins/auditorx-nextjs");
  if (catalog === claudeCatalog)
    assert.equal(entry.description, manifest.description);
}
console.log(
  "Six skills verified. Plugin " +
    manifest.version +
    ", public " +
    profile.revision +
    ", " +
    ids.size +
    " rules.",
);
