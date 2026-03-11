function detectEmotion(text) {

  const message = text.toLowerCase();

  if (
    message.includes("ansioso") ||
    message.includes("ansiedade") ||
    message.includes("nervoso")
  ) {
    return "anxiety";
  }

  if (
    message.includes("triste") ||
    message.includes("deprimido") ||
    message.includes("desanimado")
  ) {
    return "sadness";
  }

  if (
    message.includes("sozinho") ||
    message.includes("ninguém")
  ) {
    return "loneliness";
  }

  if (
    message.includes("cansado") ||
    message.includes("exausto")
  ) {
    return "exhaustion";
  }

  return "neutral";
}

module.exports = { detectEmotion };