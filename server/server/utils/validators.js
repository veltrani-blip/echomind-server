function validateChatInput(body) {

  const errors = [];

  const message =
    typeof body?.message === "string"
      ? body.message.trim()
      : "";

  const sessionId = body?.sessionId ?? null;

  if (!message) {
    errors.push("Mensagem obrigatória");
  }

  if (message.length > 2000) {
    errors.push("Mensagem muito longa");
  }

  return {
    isValid: errors.length === 0,
    errors,
    data: {
      message,
      sessionId
    }
  };
}

module.exports = {
  validateChatInput
};