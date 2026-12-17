import { NextRequest, NextResponse } from "next/server";
import { catalog, type Order } from "../../model";

// Local simulation. Each browser owns a separate disposable workspace.
const roles = {
  North: { team: "North", write: true },
  South: { team: "South", write: true },
  Viewer: { team: "North", write: false },
};
type Role = keyof typeof roles;
type Workspace = {
  role: Role;
  data: Record<string, Order[]>;
  receipts: Map<string, string>;
};
const sessions = new Map<string, Workspace>();
function seed(team: string) {
  return Array.from({ length: 7 }, (_, i) => ({
    id: i + 1,
    customer:
      team +
      " " +
      ["Aster", "Beacon", "Cedar", "Delta", "Echo", "Finch", "Grove"][i],
    product: catalog.Books[i % 2],
    note: "Sample " + (i + 1),
  }));
}
function getSession(req: NextRequest) {
  return sessions.get(req.cookies.get("desk")?.value ?? "");
}
function error(status: number, message: string) {
  return NextResponse.json({ message }, { status });
}
export function GET(req: NextRequest) {
  const session = getSession(req);
  if (!session) return error(401, "Select a demo account");
  const { team, write } = roles[session.role];
  return NextResponse.json(
    { role: session.role, team, write, orders: session.data[team] },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
export async function POST(req: NextRequest) {
  const input = await req.json().catch(() => null);
  if (!input || typeof input !== "object") return error(400, "Invalid input");
  let session = getSession(req);
  if (input.action === "login") {
    if (typeof input.role !== "string" || !Object.hasOwn(roles, input.role))
      return error(400, "Unknown demo account");
    const reply = NextResponse.json({ ok: true });
    if (!session) {
      session = {
        role: input.role,
        data: { North: seed("North"), South: seed("South") },
        receipts: new Map(),
      };
      const id = crypto.randomUUID();
      sessions.set(id, session);
      reply.cookies.set("desk", id, {
        httpOnly: true,
        sameSite: "strict",
        path: "/",
      });
    }
    session.role = input.role;
    return reply;
  }
  if (!session) return error(401, "Select a demo account");
  const { team, write } = roles[session.role];
  if (!write || input.team !== team)
    return error(403, "Unavailable for this account");
  const { customer, product, note, id, operation } = input;
  if (
    typeof customer !== "string" ||
    !customer.startsWith(team + " ") ||
    !seed(team).some((x) => x.customer === customer) ||
    typeof product !== "string" ||
    !Object.values(catalog).flat().includes(product) ||
    typeof note !== "string" ||
    !note.trim() ||
    note.length > 120 ||
    typeof operation !== "string" ||
    !operation ||
    operation.length > 128
  )
    return error(400, "Check order fields");
  const key = JSON.stringify([team, operation]);
  const fingerprint = JSON.stringify([id, customer, product, note]);
  const prior = session.receipts.get(key);
  if (prior)
    return prior === fingerprint
      ? NextResponse.json({ ok: true })
      : error(409, "Order details changed");
  const rows = session.data[team];
  if (id === null)
    rows.unshift({ id: rows.length + 1, customer, product, note });
  else {
    const row = rows.find((x) => x.id === id);
    if (!row) return error(404, "Order no longer exists");
    Object.assign(row, { customer, product, note });
  }
  session.receipts.set(key, fingerprint);
  return NextResponse.json({ ok: true });
}
