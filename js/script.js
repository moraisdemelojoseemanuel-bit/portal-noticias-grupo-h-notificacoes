
/* =========================================================
   CAPITÃO-DE-CAMPENSE
   JavaScript principal do portal de notícias
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  // =======================================================
  // 1. NOTIFICAÇÕES NA TELA
  // =======================================================

  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message, isError = false) {
    if (!toast) return;

    toast.textContent = message;
    toast.style.background = isError ? "#8a2936" : "#2c603e";
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  }


  // =======================================================
  // 2. MENU DE NAVEGAÇÃO
  // =======================================================

  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const opened = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(opened));
    });
  }


  // =======================================================
  // 3. MODO CLARO E ESCURO
  // =======================================================

  const themeToggle = document.getElementById("theme-toggle");

  try {
    if (localStorage.getItem("portalTema") === "escuro") {
      document.body.classList.add("dark-theme");
    }
  } catch (error) {
    console.warn("Não foi possível carregar o tema salvo.");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");

      try {
        localStorage.setItem(
          "portalTema",
          document.body.classList.contains("dark-theme")
            ? "escuro"
            : "claro"
        );
      } catch (error) {
        console.warn("Não foi possível salvar o tema.");
      }
    });
  }


  // =======================================================
  // 4. NOTÍCIAS DEMONSTRATIVAS
  // =======================================================

  const fallbackNews = [

    {
      id: 1,
      category: "Cidade",
      title: "Pavimentação beneficia ruas de Capitão de Campos",
      subtitle: "Obras de infraestrutura melhoram a mobilidade urbana.",
      summary: "Intervenções contemplam 12 ruas e aproximadamente 11 mil metros quadrados de pavimentação.",
      image:"https://th.bing.com/th/id/R.c57ee7c3bdfe7ee9d7c26f03f3263f27?rik=CShoWaNVHDFH1w&riu=http%3a%2f%2fstorage.stwonline.com.br%2f180graus%2fmedia%2fimage_bank%2f2026%2f4%2fentrega-pavimentacao-capita-de-campos_-7030755266118141224.jpg&ehk=UKq9bk10mwgqjZcXsJEUhOdn68U8ypODbls5VaEc8qs%3d&risl=&pid=ImgRaw&r=0",
      paragraphs: [
        "Obras de pavimentação representam um avanço para a infraestrutura urbana de Capitão de Campos. As intervenções contemplam 12 ruas e aproximadamente 11 mil metros quadrados de área pavimentada.",
        "A melhoria das vias pode facilitar o deslocamento de moradores, veículos e serviços, além de contribuir para a organização dos espaços urbanos.",
        "A ampliação da infraestrutura é importante para o desenvolvimento do município e para a qualidade de vida da população."
      ]
    },

    {
      id: 2,
      category: "Cultura",
      title: "Arraiá do Nosso Capitão celebra a cultura nordestina",
      subtitle: "Evento reúne tradição, música e manifestações culturais.",
      summary: "A programação valoriza as tradições populares e a identidade cultural do município.",
     image:"https://s2-g1.glbimg.com/bdoq9w6XnW1ljYYcdOpReKNxrwI=/4000x0/filters:format(jpeg)/https://i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2026/D/d/kBndmfS7Sty9TyPeCQxA/foto-1.jpg.jpeg",
      paragraphs: [
        "As festas juninas fazem parte da identidade cultural nordestina. Em Capitão de Campos, o Arraiá do Nosso Capitão representa um momento de valorização das tradições populares.",
        "A programação cultural reúne apresentações, música, dança e manifestações que destacam os costumes da região.",
        "Eventos como esse também incentivam a participação da comunidade e contribuem para preservar a cultura local."
      ]
    },

    {
      id: 3,
      category: "Esporte",
      title: "Arena Resendão recebe melhorias para competições esportivas",
      subtitle: "Estrutura passa por intervenções para receber atividades esportivas.",
      summary: "Melhorias incluem cobertura de arquibancadas e iluminação, com destaque para a Super Copa APPM 2026.",
      image:"https://cidadesnanet.com/portal/wp-content/uploads/2026/06/batch_WhatsApp-Image-2026-06-22-at-11.47.24-768x1024.webp",
      paragraphs: [
        "A Arena Resendão recebe melhorias em sua estrutura para oferecer melhores condições de realização de atividades esportivas.",
        "Entre as intervenções estão melhorias na cobertura das arquibancadas e na iluminação do espaço.",
        "A estrutura também ganha importância com a realização de competições, como a Super Copa APPM 2026, fortalecendo o esporte no município."
      ]
    },

    {
      id: 4,
      category: "Educação",
      title: "Ações de alfabetização reforçam o compromisso com a educação",
      subtitle: "Iniciativas de acompanhamento e incentivo à leitura valorizam a aprendizagem dos estudantes.",
      summary: "Iniciativas de acompanhamento e incentivo à leitura valorizam a aprendizagem dos estudantes.",
     image:"https://pae.seduct.campos.rj.gov.br/wp-content/uploads/2025/12/a3737a23-8a32-4b3a-b85b-39de7f6fbbb0.jpg",
      paragraphs: [
        "A alfabetização é uma etapa essencial da formação escolar. O desenvolvimento da leitura e da escrita amplia as possibilidades de aprendizagem e permite que os estudantes avancem com mais autonomia nas diferentes áreas do conhecimento.",
        "Ações de acompanhamento pedagógico, atividades de leitura e participação das famílias podem contribuir para identificar necessidades e apoiar o desenvolvimento dos alunos.",
        "Valorizar a educação significa reconhecer o trabalho de professores, equipes escolares, estudantes e responsáveis. Esta notícia tem caráter demonstrativo e pode receber dados e informações oficiais da rede municipal."
      ]
    }

  ];


  // =======================================================
  // 5. ELEMENTOS E DADOS DAS NOTÍCIAS
  // =======================================================

  let news = [...fallbackNews];

  const newsGrid = document.getElementById("news-grid");
  const heroImage = document.getElementById("hero-image");
  const heroCategory = document.getElementById("hero-category");
  const heroTitle = document.getElementById("hero-title");
  const heroSummary = document.getElementById("hero-summary");
  const heroLink = document.getElementById("hero-link");
  const heroCounter = document.getElementById("hero-counter");

  let heroIndex = 0;


  // =======================================================
  // 6. CRIAÇÃO DOS CARTÕES DE NOTÍCIAS
  // =======================================================

  function cardElement(item) {
    const card = document.createElement("article");
    card.className = "news-card";
    card.dataset.category = item.category;

    const imageLink = document.createElement("a");
    imageLink.className = "news-image";
    imageLink.href = `./article.html?id=${item.id}`;

    imageLink.style.backgroundImage =
      `url("${item.image || "./img/capitao-de-campos.jpg"}")`;

    imageLink.setAttribute(
      "aria-label",
      `Ler notícia: ${item.title}`
    );

    const content = document.createElement("div");
    content.className = "news-card-content";

    const label = document.createElement("span");
    label.className = "category-label";
    label.textContent = item.category;

    const heading = document.createElement("h3");
    const titleLink = document.createElement("a");

    titleLink.href = `./article.html?id=${item.id}`;
    titleLink.textContent = item.title;

    heading.appendChild(titleLink);

    const summary = document.createElement("p");
    summary.textContent = item.summary || item.subtitle || "";

    const more = document.createElement("a");
    more.className = "read-more";
    more.href = `./article.html?id=${item.id}`;
    more.textContent = "Ler notícia →";

    content.append(label, heading, summary, more);
    card.append(imageLink, content);

    return card;
  }


  // =======================================================
  // 7. EXIBIÇÃO DAS NOTÍCIAS
  // =======================================================

  function renderNews() {
    if (newsGrid) {
      newsGrid.replaceChildren();

      news.forEach(item => {
        newsGrid.appendChild(cardElement(item));
      });
    }

    renderSidebar();
    renderHero();
  }


  // =======================================================
  // 8. LISTAS LATERAIS
  // =======================================================

  function renderSidebar() {
    const popular = document.getElementById("popular-list");
    const recent = document.getElementById("recent-list");

    [popular, recent].forEach(list => {
      if (!list) return;

      list.replaceChildren();

      news.slice(0, 4).forEach(item => {
        const li = document.createElement("li");
        const a = document.createElement("a");

        a.href = `./article.html?id=${item.id}`;
        a.textContent = item.title;

        li.appendChild(a);
        list.appendChild(li);
      });
    });

    const related = document.getElementById("related-list");

    if (related) {
      related.replaceChildren();

      news.slice(0, 5).forEach(item => {
        const a = document.createElement("a");

        a.href = `./article.html?id=${item.id}`;
        a.textContent = item.title;

        related.appendChild(a);
      });
    }
  }


  // =======================================================
  // 9. DESTAQUE PRINCIPAL
  // =======================================================

  function renderHero() {
    if (!heroImage || !news.length) return;

    if (heroIndex >= news.length) {
      heroIndex = 0;
    }

    const item = news[heroIndex];

    heroImage.style.backgroundImage =
      `url("${item.image || "./img/capitao-de-campos.jpg"}")`;

    if (heroCategory) {
      heroCategory.textContent = item.category;
    }

    if (heroTitle) {
      heroTitle.textContent = item.title;
    }

    if (heroSummary) {
      heroSummary.textContent = item.summary || item.subtitle || "";
    }

    if (heroLink) {
      heroLink.href = `./article.html?id=${item.id}`;
    }

    if (heroCounter) {
      heroCounter.textContent = `${heroIndex + 1} / ${news.length}`;
    }
  }

  document.getElementById("hero-prev")?.addEventListener("click", () => {
    if (!news.length) return;

    heroIndex = (heroIndex - 1 + news.length) % news.length;
    renderHero();
  });

  document.getElementById("hero-next")?.addEventListener("click", () => {
    if (!news.length) return;

    heroIndex = (heroIndex + 1) % news.length;
    renderHero();
  });


  // =======================================================
  // 10. FILTROS DE CATEGORIA
  // =======================================================

  function applyFilter(category) {
    if (!newsGrid) return;

    newsGrid.querySelectorAll(".news-card").forEach(card => {
      card.classList.toggle(
        "hidden",
        category !== "Todas" && card.dataset.category !== category
      );
    });

    document.querySelectorAll("[data-filter]").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.filter === category
      );
    });
  }

  document.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
      applyFilter(button.dataset.filter);
    });
  });

  document.querySelectorAll("[data-filter-link]").forEach(link => {
    link.addEventListener("click", () => {
      applyFilter(link.dataset.filterLink);
    });
  });


  // =======================================================
  // 11. ABAS DE NOTÍCIAS
  // =======================================================

  document.querySelectorAll("[data-tab]").forEach(button => {
    button.addEventListener("click", () => {
      const popular = button.dataset.tab === "popular";

      document.getElementById("popular-list")
        ?.classList.toggle("hidden", !popular);

      document.getElementById("recent-list")
        ?.classList.toggle("hidden", popular);

      document.querySelectorAll("[data-tab]").forEach(tab => {
        tab.classList.toggle("active", tab === button);
      });
    });
  });


  // =======================================================
  // 12. PERGUNTAS FREQUENTES
  // =======================================================

  document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");

      if (!item) return;

      const opened = item.classList.toggle("open");

      button.setAttribute("aria-expanded", String(opened));

      const symbol = button.querySelector("span");

      if (symbol) {
        symbol.textContent = opened ? "−" : "+";
      }
    });
  });


  // =======================================================
  // 13. CARREGAMENTO DAS NOTÍCIAS PELA API
  // =======================================================

  async function loadNews() {
    try {
      const response = await fetch("./api/news");

      if (!response.ok) {
        throw new Error("API indisponível");
      }

      const data = await response.json();

      if (Array.isArray(data.news) && data.news.length) {
        news = data.news.map(item => ({
          ...item,
          paragraphs: Array.isArray(item.paragraphs)
            ? item.paragraphs
            : []
        }));
      }

    } catch (error) {
      console.info(
        "Usando notícias demonstrativas locais até a API ser configurada."
      );
    }

    renderNews();
  }

  renderNews();
  loadNews();


  // =======================================================
  // 14. PÁGINA INDIVIDUAL DA NOTÍCIA
  // =======================================================

  const articleTitle = document.getElementById("article-title");
  const articleBody = document.getElementById("article-body");

  let currentArticle = null;

  async function loadArticle() {
    if (!articleTitle || !articleBody) return;

    const params = new URLSearchParams(location.search);
    const id = Number(params.get("id")) || 1;

    try {
      const response = await fetch(
        `./api/news?id=${encodeURIComponent(id)}`
      );

      if (response.ok) {
        const data = await response.json();

        if (data.news) {
          currentArticle = data.news;
        }
      }

    } catch (error) {
      console.info("Utilizando notícia demonstrativa.");
    }

    if (!currentArticle) {
      currentArticle =
        fallbackNews.find(item => item.id === id) || fallbackNews[0];
    }

    document.title =
      `${currentArticle.title} | Capitão-de-Campense`;

    const category = document.getElementById("article-category");
    const subtitle = document.getElementById("article-subtitle");
    const meta = document.getElementById("article-meta");
    const image = document.getElementById("article-image");

    if (category) {
      category.textContent = currentArticle.category;
    }

    articleTitle.textContent = currentArticle.title;

    if (subtitle) {
      subtitle.textContent =
        currentArticle.subtitle || currentArticle.summary || "";
    }

    if (meta) {
      meta.textContent =
        `Capitão-de-Campense · ${currentArticle.category} · ` +
        `${currentArticle.published_at
          ? new Date(currentArticle.published_at).toLocaleDateString("pt-BR")
          : "2026"}`;
    }

    if (image) {
      image.src =
        currentArticle.image || "./img/capitao-de-campos.jpg";

      image.alt = currentArticle.title;
    }

    articleBody.replaceChildren();

    (currentArticle.paragraphs || []).forEach((paragraphText, index) => {
      if (index === 1) {
        const heading = document.createElement("h2");

        heading.textContent = "O que é importante saber";
        articleBody.appendChild(heading);
      }

      const paragraph = document.createElement("p");

      paragraph.textContent = paragraphText;
      articleBody.appendChild(paragraph);
    });

    renderComments(id);

    const share = document.getElementById("share-whatsapp");

    if (share) {
      share.addEventListener("click", () => {
        const url = new URL(
          `./article.html?id=${currentArticle.id}`,
          location.href
        ).href;

        const text = `${currentArticle.title} — ${url}`;

        window.open(
          `https://wa.me/?text=${encodeURIComponent(text)}`,
          "_blank",
          "noopener"
        );
      });
    }
  }


  // =======================================================
  // 15. SISTEMA DE COMENTÁRIOS
  // =======================================================

  function renderComments(id) {
    const form = document.getElementById("comment-form");
    const list = document.getElementById("comments-list");

    if (!form || !list) return;

    const remove = document.getElementById("remove-comment");
    const key = `portalComentarios_${id}`;

    let comments = [];

    try {
      comments = JSON.parse(localStorage.getItem(key) || "[]");

      if (!Array.isArray(comments)) {
        comments = [];
      }

    } catch (error) {
      comments = [];
    }

    function draw() {
      list.replaceChildren();

      if (!comments.length) {
        const paragraph = document.createElement("p");

        paragraph.className = "empty-state";
        paragraph.textContent = "Seja o primeiro a comentar.";

        list.appendChild(paragraph);
        return;
      }

      comments.forEach(comment => {
        const div = document.createElement("div");
        div.className = "comment-item";

        const strong = document.createElement("strong");
        strong.textContent = comment.name;

        const paragraph = document.createElement("p");
        paragraph.textContent = comment.text;

        div.append(strong, paragraph);
        list.appendChild(div);
      });
    }

    form.addEventListener("submit", event => {
      event.preventDefault();

      const name = document.getElementById("comment-name")
        ?.value.trim();

      const text = document.getElementById("comment-text")
        ?.value.trim();

      if (!name || !text) return;

      comments.push({ name, text });

      try {
        localStorage.setItem(key, JSON.stringify(comments));
      } catch (error) {
        showToast("Não foi possível salvar o comentário.", true);
        return;
      }

      form.reset();
      draw();

      showToast("Comentário adicionado neste navegador.");
    });

    remove?.addEventListener("click", () => {
      if (!comments.length) {
        showToast("Não há comentário para remover.", true);
        return;
      }

      comments.pop();

      try {
        localStorage.setItem(key, JSON.stringify(comments));
      } catch (error) {
        showToast("Não foi possível atualizar os comentários.", true);
        return;
      }

      draw();

      showToast("Último comentário removido deste navegador.");
    });

    draw();
  }

  loadArticle();


  // =======================================================
  // 16. FORMULÁRIO DE CONTATO
  // =======================================================

  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();

      showToast(
        "Formulário demonstrativo. Configure um serviço de recebimento para enviar mensagens."
      );

      contactForm.reset();
    });
  }

});
