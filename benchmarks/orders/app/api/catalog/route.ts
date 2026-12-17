import { catalog } from "../../model";
export function GET(request: Request) {
  const category = new URL(request.url).searchParams.get("category") ?? "";
  return Response.json({
    items: Object.hasOwn(catalog, category) ? catalog[category] : [],
  });
}
