import sitemap from "@/app/sitemap";

export async function GET() {
  const entries = await sitemap();
  const body = entries.map((item) => item.url).join("\n") + "\n";
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600"
    }
  });
}
