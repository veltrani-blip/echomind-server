const WebSocket = require("ws");
const fetch = require("node-fetch");
const dotenv = require("dotenv");

dotenv.config();

const wss = new WebSocket.Server({ port: 3001 });

console.log("Realtime server running on port 3001");

wss.on("connection", async (client) => {

  console.log("Client connected");

  try {

    const response = await fetch("https://api.openai.com/v1/realtime/sessions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-realtime-preview",
        voice: "alloy"
      })
    });

    const data = await response.json();

    const ephemeralKey = data.client_secret.value;

    client.send(JSON.stringify({
      type: "session",
      ephemeralKey
    }));

  } catch (err) {

    console.error(err);

    client.send(JSON.stringify({
      type: "error",
      message: "Failed to create realtime session"
    }));

  }

});