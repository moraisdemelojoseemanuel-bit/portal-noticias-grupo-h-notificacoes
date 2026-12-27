document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("admin-news-form");
  const status = document.getElementById("admin-status");
  const tokenInput = document.getElementById("admin-token");

  if (!form || !status || !tokenInput) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const token = tokenInput.value.trim();

    if (!token) {
      status.textContent = "Informe o token administrativo.";
      return;
    }

    const paragraphs = document
      .getElementById("admin-content")
      .value
      .split(/\n\s*\n/)
      .map(p => p.trim())
      .filter(Boolean);

    const payload = {
      title: document.getElementById("admin-title").value.trim(),
      category: document.getElementById("admin-category").value,
      subtitle: document.getElementById("admin-subtitle").value.trim(),
      summary: document.getElementById("admin-summary").value.trim(),
      image: document.getElementById("admin-image").value.trim(),
      paragraphs
    };

    if (!paragraphs.length) {
      status.textContent = "Escreva o texto completo da notícia.";
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    status.textContent = "Publicando notícia...";

    try {
      const response = await fetch("/api/admin/publish", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Não foi possível publicar.");
      }

      form.reset();

      document.getElementById("admin-image").value =
        "./img/capitao-de-campos.jpg";

      status.textContent = result.notificationSent
        ? "Notícia publicada. O OneSignal aceitou a solicitação de notificação."
        : `Notícia publicada, mas a notificação não foi enviada: ${result.notificationMessage}`;

    } catch (error) {
      status.textContent =
        error.message || "Erro de conexão com o servidor.";
    } finally {
      submitButton.disabled = false;
    }
  });
});