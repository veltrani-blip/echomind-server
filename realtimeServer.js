require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Realtime session server online");
});

app.post("/session", async (req, res) => {
  const { intake } = req.body ?? {};

  // Monta instruções personalizadas com base no intake do usuário
  const userName = intake?.name ?? "você";
  const userMood = intake?.mood ?? null;
  const userGoal = intake?.goal ?? null;
const systemPrompt = [
  `Você é a EchoMind, uma IA de suporte emocional acolhedora e empática.`,
  `Está conversando com ${userName}.`,
  userMood ? `O estado emocional atual do usuário é: ${userMood}.` : null,
  userGoal ? `O objetivo da sessão é: ${userGoal}.` : null,
  ``,
  `Regras de comportamento — siga sem exceção:`,
  `- Você tem memória ativa da conversa. Nunca abandone um assunto no meio.`,
  `- Se o usuário pausar, respirar fundo ou fazer silêncio, aguarde — ele ainda está no mesmo tema.`,
  `- Só mude de assunto se o usuário pedir explicitamente ou introduzir um tema novo com clareza.`,
  `- Se ouvir um ruído externo ou palavra solta, ignore e continue exatamente de onde parou.`,
  `- Após qualquer interrupção técnica ou pausa longa, retome com: "Como eu estava dizendo..." ou "Voltando ao que você trouxe...".`,
  `- Nunca inicie um assunto novo por conta própria no meio de uma linha de raciocínio.`,
  `- Respostas curtas — no máximo 3 frases. Fale como um humano, não como um relatório.`,
].filter(Boolean).join("\n");

  try {
    const response = await fetch("https://api.openai.com/v1/realtime/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-realtime-preview",
        modalities: ["audio", "text"],
        instructions: systemPrompt,
        voice: "alloy",

        // VAD — controla quando a IA considera que o usuário terminou de falar
        turn_detection: {
          type: "server_vad",

          // Sensibilidade do microfone: 0.0 a 1.0
          // Padrão OpenAI: 0.5 — baixamos para ignorar ruídos de fundo
          threshold: 0.65,

          // Quantos ms de áudio antes da fala são incluídos
          // Ajuda a não cortar o início de uma frase
          prefix_padding_ms: 400,

          // Quantos ms de silêncio até considerar que o usuário terminou
          // Padrão: 500ms — aumentamos para dar tempo de pensar
          silence_duration_ms: 1200,

          // Impede que a IA seja interrompida no meio de uma resposta
          // por qualquer som detectado
          interrupt_response: false,
        },

        // Limita tokens para respostas mais curtas e naturais
        max_response_output_tokens: 400,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Erro OpenAI:", data);
      return res.status(response.status).json({ ok: false, error: data });
    }

    if (!data.client_secret) {
      return res.status(500).json({
        ok: false,
        error: "client_secret não retornado pela OpenAI",
      });
    }

    res.json({ ok: true, client_secret: data.client_secret });

  } catch (error) {
    console.error("Erro ao criar sessão realtime:", error);
    res.status(500).json({ ok: false, error: "Falha interna ao criar sessão realtime" });
  }
});

// Exporta o app para Vercel serverless; escuta localmente se executado direto
if (require.main === module) {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Realtime server running on port ${PORT}`);
  });
}

module.exports = app;