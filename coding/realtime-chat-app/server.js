/*
 * Open two clients and type in one. Both should see the message, even the sender.
 * The server does the echo, so the client doesn't print its own message twice.
 * Check each socket before sending: a client that's closing can't receive it.
 */

const WebSocket = require("ws");
const wss = new WebSocket.Server({ port: 8080 });

console.log("Chat server running at ws://localhost:8080");

const clients = new Set();

wss.on("connection", (ws) => {
  clients.add(ws);
  console.log("Client connected. Total: ", clients.size);
  ws.send("[server] connected. Type messages and press Enter.");

  ws.on("message", (data) => {
    const msg = data.toString();
    for (const client of clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(msg);
      }
    }
  });

  ws.on("close", () => {
    clients.delete(ws);
    console.log("Client disconnected. Total:", clients.size);
  });
});
