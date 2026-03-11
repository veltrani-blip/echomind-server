require("dotenv").config();

const express = require("express");
const cors = require("cors");

require("./db");

const chatRoutes = require("./routes/chatRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: "*"
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Servidor Echomind online");
});

app.use("/", chatRoutes);

app.listen(PORT, () => {
  console.log("Servidor rodando na porta " + PORT);
});