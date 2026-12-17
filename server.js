
import express from "express";
import { WebSocketServer } from "ws";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("SHERU BHAI FX BOT is online");
});

app.get("/health", (req, res) => {
  res.json({
    status: "online",
    app: "SHERU BHAI FX BOT"
  });
});

app.get("/signal", (req, res) => {
  res.json({
    signal: "WAIT",
    confidence: 0,
    reason: "Live market data is not connected yet."
  });
});

const server = app.listen(process.env.PORT || 3000, () => {
  console.log("SHERU BHAI FX BOT is running");
});

const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  ws.send(JSON.stringify({
    status: "connected",
    message: "SHERU BHAI FX BOT"
  }));
});
