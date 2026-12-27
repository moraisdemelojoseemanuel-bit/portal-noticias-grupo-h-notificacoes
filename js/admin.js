document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("admin-news-form");
  const status = document.getElementById("admin-status");
  const tokenInput = document.getElementById("admin-token");
  tokenInput.value = sessionStorage.getItem("portalAdminToken") || "";
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const token = tokenInput.value.trim();
    if (!token) { status.textContent = "Informe o token administrativo."; return; }
    const paragraphs = document.getElementById("admin-content").value.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
    const payload = {
      title: document.getElementById("admin-title").value.trim(),
      category: document.getElementById("admin-category").value,
      subtitle: document.getElementById("admin-subtitle").value.trim(),
      summary: document.getElementById("admin-summary").value.trim(),
      image: document.getElementById("admin-image").value.trim() || "./img/capitao-de-campos.jpg",
      paragraphs
    };
    if (!paragraphs.length) { status.textContent = "Escreva o texto completo da notícia."; return; }
    status.textContent = "Publicando notícia e solicitando notificação...";
    try {
      const response = await fetch("./api/admin/publish", {
        method: "POST",
        headers: {"Content-Type": "application/json", "Authorization": `Bearer ${token}`},
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Não foi possível publicar.");
      sessionStorage.setItem("portalAdminToken", token);
      form.reset();
      document.getElementById("admin-image").value = "./img/capitao-de-campos.jpg";
      status.textContent = result.notificationSent
        ? `Notícia publicada! Notificação aceita pelo OneSignal. ID da notícia: ${result.id}.`
        : `Notícia publicada, mas a notificação não foi confirmada: ${result.notificationMessage || "verifique a configuração do OneSignal"}`;
    } catch (error) {
      status.textContent = error.message;
    }
  });
});
