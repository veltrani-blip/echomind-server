const { detectEmotion } = require("./emotionDetector");
const { updateMentalState } = require("./mentalState");
const { detectCrisis, crisisResponse } = require("./sosSystem");

function generateReply({ message, sessionId }) {

  console.log("Mensagem recebida:", message);

  if (message.toLowerCase().includes("morrer")) {

    console.log("CRISE DETECTADA");

    return {
      reply: "SOS ATIVADO"
    };

  }

  return {
    reply: "Resposta normal"
  };
}

module.exports = {
  generateReply
};

  const emotion = detectEmotion(message);

  updateMentalState(sessionId, emotion);

  if (emotion === "anxiety") {
    return {
      reply: "A ansiedade pode ser muito intensa às vezes. Você percebe quando ela costuma aparecer?"
    };
  }

  if (emotion === "sadness") {
    return {
      reply: "Sinto muito que esteja passando por isso. Quer me contar um pouco mais sobre o que aconteceu?"
    };
  }

  if (emotion === "loneliness") {
    return {
      reply: "Sentir-se sozinho pode ser difícil. Você tem alguém com quem costuma conversar?"
    };
  }

  if (emotion === "exhaustion") {
    return {
      reply: "Parece que você está carregando bastante peso emocional. Como foram seus últimos dias?"
    };
  }

  return {
    reply: "Estou aqui para te ouvir. O que você gostaria de compartilhar agora?"
  };

