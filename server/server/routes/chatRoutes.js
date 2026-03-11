const express = require("express");

const router = express.Router();

const controller = require("../controllers/chatController");

router.post("/chat", controller.postChat);

module.exports = router;