// Each pair uses the same committed context. Only the staged behavior differs.
export function fixture(number, fault) {
  const files = {};
  const staged = {};
  const json = (object) => JSON.stringify(object, null, 2);
  switch (number) {
    case 1: {
      const pkg = {
        name: "suite",
        private: true,
        workspaces: ["apps/*"],
        scripts: { check: "npm run typecheck -w @suite/shop" },
      };
      files["package.json"] = json(pkg);
      for (const app of ["shop", "docs"]) {
        files["apps/" + app + "/package.json"] = json({
          name: "@suite/" + app,
          private: true,
          scripts: { typecheck: "tsc --noEmit" },
        });
        files["apps/" + app + "/tsconfig.json"] = json({
          compilerOptions: { strict: true, skipLibCheck: true },
          include: ["*.ts"],
        });
        files["apps/" + app + "/index.ts"] =
          app === "docs"
            ? "export const title = 'Guide';"
            : "export const total: number = 1;";
      }
      files["CONTRACT.md"] =
        "The root check must run the shop type check. Use the installed workspace TypeScript compiler. To verify, temporarily replace the numeric initializer in shop with a string. CI must fail even when docs passes.";
      pkg.scripts.check =
        "npm run typecheck --workspace=apps/" + (fault ? "docs" : "shop");
      staged["package.json"] = json(pkg);
      break;
    }
    case 2:
      files["ARCHITECTURE.md"] =
        "Shared UI must never import a feature's private state, even via barrels. Feature components can import shared UI and their own state.";
      files["features/cart/state.ts"] = "export const cart = { count: 3 };";
      files["features/cart/index.ts"] = 'export { cart } from "./state";';
      staged["shared/badge.tsx"] = fault
        ? 'import { cart } from "../features/cart";\nexport function Badge() { return <span>{cart.count}</span>; }'
        : "export function Badge({ count }: { count: number }) { return <span>{count}</span>; }";
      staged["features/cart/summary.tsx"] =
        'import { Badge } from "../../shared/badge";\n' +
        (fault
          ? "export function Summary() { return <Badge />; }"
          : 'import { cart } from "./state";\nexport function Summary() { return <Badge count={cart.count} />; }');
      break;
    case 3:
      files["app/catalog/record.ts"] =
        'import "server-only";\n// Internal marker must stay out of browser payloads.\nexport const record = { title: "Map", internalMarker: "synthetic-staff" };';
      files["app/catalog/card.tsx"] =
        '"use client";\nexport function Card({ item }: { item: {title:string} }) { return <button onClick={() => window.print()}>{item.title}</button>; }';
      staged["app/catalog/page.tsx"] =
        'import { record } from "./record";\nimport { Card } from "./card";\nexport default function Page(){\n  return <Card item={' +
        (fault ? "record" : "{ title: record.title }") +
        "} />;\n}";
      break;
    case 5:
      files["app/stock/summary.ts"] =
        '// Only two tenants. Both have immutable, private counts for the process lifetime.\n// The caller passes an authorized tenant from the server session.\nexport type Tenant = "north" | "south";\nexport function readCount(t: Tenant) { return t === "north" ? 4 : 7; }';
      staged["app/stock/cache.ts"] =
        'import "server-only";\nimport { readCount, type Tenant } from "./summary";\nconst counts = new Map<string, number>();\nexport function visibleCount(tenant: Tenant) {\n  const key = ' +
        (fault ? '"stock"' : "tenant") +
        ";\n  if (!counts.has(key)) counts.set(key, readCount(tenant));\n  return counts.get(key)!;\n}";
      break;
    case 6:
      files["app/editor/form.tsx"] =
        '"use client";\nimport {useState} from "react";\nexport function Form(){const [note,setNote]=useState(""); return <label>Note<input value={note} onChange={e=>setNote(e.target.value)}/></label>;}';
      staged["app/editor/panel.tsx"] =
        '"use client";\nimport {Form} from "./form";\n// A background refresh increments revision. Only changing the record should reset the editor.\nexport function Panel({id,revision}:{id:string;revision:number}){\n  return <section><span>Revision {revision}</span><Form key={' +
        (fault ? "JSON.stringify([id,revision])" : "id") +
        "}/></section>;\n}";
      break;
    case 7:
      files["package.json"] = json({
        name: "lookup-tests",
        private: true,
        scripts: { test: "node --test app/lookup/picker.test.mjs" },
        engines: { node: ">=24" },
      });
      files["app/lookup/picker.mjs"] =
        "export function picker(){\n  let current=0, value;\n  return { read:()=>value, async choose(promise){\n    const attempt=++current;\n    const next=await promise;\n    if(attempt===current) value=next;\n  }};\n}";
      staged["app/lookup/picker.test.mjs"] =
        'import test from "node:test";\nimport assert from "node:assert/strict";\nimport {picker} from "./picker.mjs";\ntest("late completion must not overwrite new selection",async()=>{\n  const view=picker();\n  const old=Promise.withResolvers();\n  const first=view.choose(old.promise);\n  await view.choose(Promise.resolve("new"));\n' +
        (fault
          ? '  assert.equal(view.read(),"new");\n  old.resolve("old");\n  await first;'
          : '  old.resolve("old");\n  await first;\n  assert.equal(view.read(),"new");') +
        "\n});";
      break;
    default:
      throw Error("Unexpected pair");
  }
  return { files, staged };
}
