const memory = require("../services/memory");
const { generateReply } = require("../services/ai");
const { validateChatInput } = require("../utils/validators");

async function postChat(req, res) {
  try {

    const validation = validateChatInput(req.body);

    if (!validation.isValid) {
      return res.status(400).json({
        ok: false,
        errors: validation.errors,
      });
    }

    const { message, sessionId } = validation.data;

    const safeSessionId = await memory.ensureSession(sessionId);

    await memory.saveMessage(safeSessionId, "user", message);

    const history = await memory.getMessagesBySession(safeSessionId, 20);

    const aiResult = await generateReply({
      message,
      history,
    });

    await memory.saveMessage(safeSessionId, "assistant", aiResult.reply);

    const updatedHistory = await memory.getMessagesBySession(safeSessionId, 20);

    return res.json({
      ok: true,
      sessionId: safeSessionId,
      reply: aiResult.reply,
      history: updatedHistory,
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      ok: false,
      error: "Erro interno do servidor",
    });

  }
}

module.exports = {
  postChat,
};