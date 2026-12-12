/* 
1.) Accept Websocket connections,
2.) Recieve messages from any client, 
3.) Broadcast that message to every connected client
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
