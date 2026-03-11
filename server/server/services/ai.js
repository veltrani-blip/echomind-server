function fakeTherapyResponse(message) {

  const text = String(message || "").toLowerCase();

  if (text.includes("ansioso") || text.includes("ansiedade")) {
    return "Entendo. Quando essa ansiedade costuma aparecer com mais força?";
  }

  if (text.includes("triste") || text.includes("tristeza")) {
    return "Sinto muito que você esteja passando por isso. Quer me contar o que aconteceu?";
  }

  if (text.includes("cansado")) {
    return "Parece que você está carregando muita coisa. Esse cansaço é mais físico ou emocional?";
  }

  if (text.includes("raiva")) {
    return "Entendo. A raiva geralmente aparece quando algo importante nos afetou. O que aconteceu?";
  }

  return "Estou aqui para te ouvir. Quer me contar um pouco mais sobre o que está sentindo?";
}

async function generateReply({ message }) {

  const reply = fakeTherapyResponse(message);

  return {
    reply,
    meta: {
      provider: "echomind-fake-ai"
    }
  };

}

module.exports = {
  generateReply
};