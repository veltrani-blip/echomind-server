const socket = new WebSocket("ws://localhost:3001");

export function connectRealtime() {
  socket.onopen = () => {
    console.log("Conectado ao servidor realtime");
  };

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    console.log("Mensagem do servidor:", data);

    if (data.type === "session") {
      console.log("Ephemeral key:", data.ephemeralKey);
    }
  };

  socket.onerror = (err) => {
    console.error("Erro realtime:", err);
  };
}