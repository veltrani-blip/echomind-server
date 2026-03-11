const memory = require("../services/memory");
const { generateReply } = require("../services/ai");

async function postChat(req, res) {

  try {

    const { message, sessionId } = req.body;

    if (!message) {
      return res.status(400).json({
        ok: false,
        error: "Mensagem vazia"
      });
    }

    const safeSessionId = await memory.ensureSession(sessionId);

    await memory.saveMessage(
      safeSessionId,
      "user",
      message
    );

    const history = await memory.getMessagesBySession(
      safeSessionId,
      20
    );

    const aiResult = generateReply({
  message,
  sessionId: safeSessionId
});

    await memory.saveMessage(
      safeSessionId,
      "assistant",
      aiResult.reply
    );

    return res.json({
      ok: true,
      reply: aiResult.reply,
      sessionId: safeSessionId
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      ok: false,
      error: "Erro interno"
    });

  }

}

module.exports = {
  postChat
};