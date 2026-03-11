function detectCrisis(text) {

  const message = String(text || "").toLowerCase();

  if (
    message.includes("quero morrer") ||
    message.includes("suicidio") ||
    message.includes("suicídio") ||
    message.includes("acabar com minha vida") ||
    message.includes("não aguento mais viver") ||
    message.includes("nao aguento mais viver")
  ) {
    return true;
  }

  return false;
}

function crisisResponse() {

  return `Eu sinto muito que você esteja passando por um momento tão difícil.

Você não precisa enfrentar isso sozinho.

Procure alguém de confiança ou um profissional.

No Brasil você pode ligar gratuitamente para:

CVV — 188

Eles oferecem apoio emocional 24 horas.`;
}

module.exports = {
  detectCrisis,
  crisisResponse
};