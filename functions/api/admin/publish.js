export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ error: "Banco D1 não configurado." }, 503);
  if (!env.ADMIN_TOKEN || !env.ONESIGNAL_APP_ID || !env.ONESIGNAL_REST_API_KEY) {
    return json({ error: "Configure ADMIN_TOKEN, ONESIGNAL_APP_ID e ONESIGNAL_REST_API_KEY nas variáveis/segredos do Cloudflare." }, 503);
  }
  const auth = request.headers.get("Authorization") || "";
  const suppliedToken = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!safeEqual(suppliedToken, env.ADMIN_TOKEN)) return json({ error: "Acesso não autorizado." }, 401);

  let body;
  try { body = await request.json(); } catch (_) { return json({ error: "JSON inválido." }, 400); }
  const categories = ["Cidade", "Cultura", "Esporte", "Educação"];
  const title = clean(body.title, 110);
  const category = categories.includes(body.category) ? body.category : "";
  const subtitle = clean(body.subtitle, 180);
  const summary = clean(body.summary, 240);
  const image = clean(body.image || "./img/capitao-de-campos.jpg", 240);
  const paragraphs = Array.isArray(body.paragraphs) ? body.paragraphs.map(p => clean(p, 5000)).filter(Boolean).slice(0, 30) : [];
  if (!title || !category || !subtitle || !summary || !paragraphs.length) {
    return json({ error: "Preencha título, editoria, subtítulo, resumo e texto completo." }, 400);
  }

  const publishedAt = new Date().toISOString();
  const inserted = await env.DB.prepare(
    "INSERT INTO news (category, title, subtitle, summary, image, paragraphs, published_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
  ).bind(category, title, subtitle, summary, image, JSON.stringify(paragraphs), publishedAt).run();
  const id = inserted.meta.last_row_id;
  const articleUrl = new URL(`/article.html?id=${id}`, request.url).toString();

  let notificationSent = false;
  let notificationMessage = "";
  try {
    const pushResponse = await fetch("https://api.onesignal.com/notifications", {
      method: "POST",
      headers: {
        "Authorization": `Key ${env.ONESIGNAL_REST_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        app_id: env.ONESIGNAL_APP_ID,
        target_channel: "push",
        included_segments: ["Subscribed Users"],
        headings: { pt: "Nova notícia no Capitão-de-Campense", en: "Nova notícia no Capitão-de-Campense" },
        contents: { pt: title, en: title },
        url: articleUrl
      })
    });
    const pushResult = await pushResponse.json().catch(() => ({}));
    notificationSent = pushResponse.ok && Boolean(pushResult.id);
    if (!notificationSent) notificationMessage = pushResult.errors ? JSON.stringify(pushResult.errors) : `OneSignal respondeu com status ${pushResponse.status}.`;
  } catch (error) {
    notificationMessage = "Falha de comunicação com o OneSignal.";
  }
  return json({ ok: true, id, notificationSent, notificationMessage });
}
function clean(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}
function safeEqual(a, b) {
  if (a.length !== b.length || !a.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return result === 0;
}
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}
