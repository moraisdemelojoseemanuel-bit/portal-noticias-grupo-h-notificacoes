export async function onRequestGet({ request, env }) {
  if (!env.DB) return json({ error: "Banco D1 não configurado." }, 503);
  const id = new URL(request.url).searchParams.get("id");
  if (id) {
    const row = await env.DB.prepare(
      "SELECT id, category, title, subtitle, summary, image, paragraphs, published_at FROM news WHERE id = ?"
    ).bind(Number(id)).first();
    if (!row) return json({ error: "Notícia não encontrada." }, 404);
    return json({ news: unpack(row) });
  }
  const result = await env.DB.prepare(
    "SELECT id, category, title, subtitle, summary, image, paragraphs, published_at FROM news ORDER BY published_at DESC, id DESC"
  ).all();
  return json({ news: (result.results || []).map(unpack) });
}
function unpack(row) {
  let paragraphs = [];
  try { paragraphs = JSON.parse(row.paragraphs || "[]"); } catch (_) {}
  return { ...row, paragraphs };
}
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}
