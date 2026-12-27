
require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_DIR = path.join(__dirname, "data");
const NEWS_FILE = path.join(DATA_DIR, "news.json");

const CATEGORIES = [
  "Cidade",
  "Cultura",
  "Esporte",
  "Educação"
];

// Segurança básica
app.use(helmet({
  contentSecurityPolicy: false
}));

app.use(express.json({
  limit: "1mb"
}));

// Limite de publicações administrativas
const publishLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    error: "Muitas tentativas. Aguarde alguns minutos."
  }
});

// Comparação segura de tokens
function safeEqual(a, b) {
  const first = Buffer.from(String(a));
  const second = Buffer.from(String(b));

  return first.length === second.length &&
    crypto.timingSafeEqual(first, second);
}

// Autenticação administrativa
function authenticateAdmin(req, res, next) {
  const configuredToken = process.env.ADMIN_TOKEN;
  const authorization = req.headers.authorization || "";

  const receivedToken = authorization.startsWith("Bearer ")
    ? authorization.slice(7)
    : "";

  if (!configuredToken || configuredToken.length < 24) {
    return res.status(500).json({
      error: "Token administrativo não configurado corretamente."
    });
  }

  if (!receivedToken || !safeEqual(receivedToken, configuredToken)) {
    return res.status(401).json({
      error: "Token administrativo inválido."
    });
  }

  next();
}

// Ler notícias
async function readNews() {
  try {
    const content = await fs.readFile(NEWS_FILE, "utf8");
    const news = JSON.parse(content);

    return Array.isArray(news) ? news : [];

  } catch (error) {
    if (error.code === "ENOENT") {
      await fs.mkdir(DATA_DIR, {
        recursive: true
      });

      await fs.writeFile(NEWS_FILE, "[]", "utf8");

      return [];
    }

    throw error;
  }
}

// Salvar notícias
async function saveNews(news) {
  await fs.mkdir(DATA_DIR, {
    recursive: true
  });

  const temporaryFile = `${NEWS_FILE}.tmp`;

  await fs.writeFile(
    temporaryFile,
    JSON.stringify(news, null, 2),
    "utf8"
  );

  await fs.rename(temporaryFile, NEWS_FILE);
}

// Enviar notificação pelo OneSignal
async function sendOneSignalNotification(news) {
  const appId = process.env.ONESIGNAL_APP_ID;
  const apiKey = process.env.ONESIGNAL_REST_API_KEY;
  const siteUrl = process.env.PUBLIC_SITE_URL;

  if (!appId || !apiKey || !siteUrl) {
    return {
      sent: false,
      message: "Configure as credenciais e o endereço público do portal."
    };
  }

  try {
    const response = await fetch(
      "https://api.onesignal.com/notifications",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          "Authorization": `Key ${apiKey}`
        },

        body: JSON.stringify({
          app_id: appId,
          target_channel: "push",
          included_segments: ["Subscribed Users"],

          headings: {
            pt: "Nova notícia no Capitão-de-Campense"
          },

          contents: {
            pt: news.title
          },

          url: `${siteUrl.replace(/\/$/, "")}/article.html?id=${encodeURIComponent(news.id)}`
        })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("Erro OneSignal:", result.errors);

      return {
        sent: false,
        message: result.errors
          ? JSON.stringify(result.errors)
          : "O OneSignal recusou a solicitação."
      };
    }

    return {
      sent: true,
      message: "Solicitação aceita pelo OneSignal."
    };

  } catch (error) {
    console.error("Erro de conexão OneSignal:", error);

    return {
      sent: false,
      message: "Não foi possível conectar ao OneSignal."
    };
  }
}

// Lista pública de notícias
app.get("/api/news", async (req, res) => {
  try {
    const news = await readNews();

    news.sort((a, b) =>
      new Date(b.createdAt) - new Date(a.createdAt)
    );

    res.json(news);

  } catch (error) {
    console.error("Erro ao carregar notícias:", error);

    res.status(500).json({
      error: "Não foi possível carregar as notícias."
    });
  }
});

// Publicação administrativa
app.post(
  "/api/admin/publish",
  publishLimiter,
  authenticateAdmin,
  async (req, res) => {
    try {
      const {
        title,
        category,
        subtitle,
        summary,
        image,
        paragraphs
      } = req.body;

      // Validação dos campos
      if (
        typeof title !== "string" ||
        typeof subtitle !== "string" ||
        typeof summary !== "string" ||
        !Array.isArray(paragraphs)
      ) {
        return res.status(400).json({
          error: "Dados da notícia incompletos."
        });
      }

      if (
        title.trim().length < 5 ||
        title.trim().length > 110 ||
        subtitle.trim().length > 180 ||
        summary.trim().length > 240 ||
        !CATEGORIES.includes(category) ||
        paragraphs.length === 0 ||
        paragraphs.length > 40 ||
        paragraphs.some(p =>
          typeof p !== "string" ||
          !p.trim() ||
          p.length > 10000
        )
      ) {
        return res.status(400).json({
          error: "Confira os campos e os limites de texto."
        });
      }

      // Criar notícia
      const news = await readNews();

      const newArticle = {
        id: crypto.randomUUID(),

        title: title.trim(),
        category,
        subtitle: subtitle.trim(),
        summary: summary.trim(),

        image:
          typeof image === "string" &&
          image.startsWith("./img/")
            ? image
            : "./img/capitao-de-campos.jpg",

        paragraphs: paragraphs.map(p => p.trim()),

        createdAt: new Date().toISOString()
      };

      // Salvar notícia antes de notificar
      news.push(newArticle);

      await saveNews(news);

      // Enviar notificação
      const notification =
        await sendOneSignalNotification(newArticle);

      return res.status(201).json({
        success: true,
        id: newArticle.id,
        notificationSent: notification.sent,
        notificationMessage: notification.message
      });

    } catch (error) {
      console.error("Erro ao publicar:", error);

      return res.status(500).json({
        error: "Erro interno ao publicar a notícia."
      });
    }
  }
);

// Bloquear arquivos privados
app.use((req, res, next) => {
  const blocked = [
    "/.env",
    "/server.js",
    "/package.json",
    "/package-lock.json",
    "/data",
    "/node_modules",
    "/.git"
  ];

  if (blocked.some(item =>
    req.path === item ||
    req.path.startsWith(item + "/")
  )) {
    return res.sendStatus(404);
  }

  next();
});

// Disponibilizar arquivos públicos do portal
app.use(express.static(__dirname, {
  dotfiles: "ignore",
  index: "index.html"
}));

// Iniciar servidor
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Portal disponível em http://localhost:${PORT}`);
  console.log(`Acesso pelo celular: http://192.168.0.103:${PORT}`);
});