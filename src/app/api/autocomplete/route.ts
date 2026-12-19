import { suggest } from "@/field/wiki";
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q")?.trim();
  if (!q || q.length > 125) return Response.json([]);
  try {
    return Response.json(
      (await suggest(q)).map((p) => ({
        title: p.title,
        description: p.description ?? "",
        category: "Wikipedia",
        thumbnail: null,
      })),
      { headers: { "Cache-Control": "public, max-age=300, s-maxage=3600" } },
    );
  } catch {
    return Response.json([], { headers: { "Cache-Control": "no-store" } });
  }
}
