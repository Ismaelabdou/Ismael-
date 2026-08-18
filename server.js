const express = require("express");
const OpenAI = require("openai");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN;
const WHATSAPP_ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN;
const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
const GRAPH_API_VERSION = process.env.GRAPH_API_VERSION || "v23.0";
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

const openai = OPENAI_API_KEY
  ? new OpenAI({ apiKey: OPENAI_API_KEY })
  : null;

// --------------------------------------------------
// Page d'accueil
// --------------------------------------------------

app.get("/", (req, res) => {
  res.json({
    name: "NCT AI API",
    company: "Next Com Technology",
    status: "online",
    service: "WhatsApp AI",
    version: "1.0.0"
  });
});

// --------------------------------------------------
// Vérification du Webhook WhatsApp
// --------------------------------------------------

app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("Webhook WhatsApp vérifié.");
    return res.status(200).send(challenge);
  }

  console.log("Échec de vérification du webhook.");
  return res.sendStatus(403);
});

// --------------------------------------------------
// Réception des messages WhatsApp
// --------------------------------------------------

app.post("/webhook", async (req, res) => {
  try {
    const body = req.body;

    console.log("Webhook reçu :", JSON.stringify(body, null, 2));

    if (body.object !== "whatsapp_business_account") {
      return res.sendStatus(404);
    }

    const entries = body.entry || [];

    for (const entry of entries) {
      const changes = entry.changes || [];

      for (const change of changes) {
        const value = change.value;

        if (!value || !value.messages) {
          continue;
        }

        for (const message of value.messages) {
          if (message.type !== "text") {
            continue;
          }

          const from = message.from;
          const userMessage = message.text?.body?.trim();

          if (!from || !userMessage) {
            continue;
          }

          console.log(`Message WhatsApp de ${from}: ${userMessage}`);

          const aiResponse = await generateAIResponse(userMessage);

          await sendWhatsAppMessage(from, aiResponse);
        }
      }
    }

    return res.sendStatus(200);

  } catch (error) {
    console.error("Erreur webhook :", error);
    return res.sendStatus(500);
  }
});

// --------------------------------------------------
// Génération de la réponse NCT AI
// --------------------------------------------------

async function generateAIResponse(message) {
  if (!openai) {
    return `🤖 NCT AI

Bonjour ! Votre message a bien été reçu.

Le service d'intelligence artificielle est actuellement en cours de configuration.

— Next Com Technology (NCT)`;
  }

  try {
    const response = await openai.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5-mini",
      instructions: `
Tu es NCT AI, l'assistant intelligent de Next Com Technology (NCT).

Tu réponds principalement aux utilisateurs sur WhatsApp.

Règles :
- Répondre en français sauf si l'utilisateur utilise une autre langue.
- Être professionnel, clair et utile.
- Répondre de manière concise adaptée à WhatsApp.
- Ne pas inventer des informations.
- Pour les services de Next Com Technology, expliquer clairement les possibilités.
`,
      input: message
    });

    return response.output_text || "Désolé, je n'ai pas pu générer une réponse.";

  } catch (error) {
    console.error("Erreur IA :", error);

    return `🤖 NCT AI

Désolé, une erreur temporaire s'est produite.
Veuillez réessayer dans quelques instants.`;
  }
}

// --------------------------------------------------
// Envoi du message vers WhatsApp
// --------------------------------------------------

async function sendWhatsAppMessage(to, message) {
  if (!WHATSAPP_ACCESS_TOKEN || !PHONE_NUMBER_ID) {
    console.error("Configuration WhatsApp manquante.");
    return;
  }

  const url =
    `https://graph.facebook.com/${GRAPH_API_VERSION}/` +
    `${PHONE_NUMBER_ID}/messages`;

  const response = await fetch(url, {
    method: "POST",

    headers: {
      "Authorization": `Bearer ${WHATSAPP_ACCESS_TOKEN}`,
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: to,
      type: "text",
      text: {
        preview_url: false,
        body: message
      }
    })
  });

  const data = await response.json();

  if (!response.ok) {
    console.error("Erreur WhatsApp :", data);
    throw new Error("Impossible d'envoyer le message WhatsApp.");
  }

  console.log("Message WhatsApp envoyé :", data);
}

// --------------------------------------------------
// Démarrage du serveur
// --------------------------------------------------

app.listen(PORT, () => {
  console.log(`NCT AI API démarrée sur le port ${PORT}`);
});
