const express = require("express");

const router = express.Router();

router.post("/chat", (req, res) => {

  const { message } = req.body;

  let reply = "Estou aqui para te ouvir.";

  if (message && message.toLowerCase().includes("triste")) {
    reply = "Sinto muito que você esteja se sentindo assim. Quer me contar o que aconteceu?";
  }

  if (message && message.toLowerCase().includes("ansioso")) {
    reply = "Entendo. Quando essa ansiedade costuma aparecer com mais força?";
  }

  res.json({
    ok: true,
    reply
  });

});

module.exports = router;