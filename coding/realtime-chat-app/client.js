const WebSocketClient = require("ws");
const readline = require("readline");

const wsClient = new WebSocketClient("ws://localhost:8080");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

wsClient.on("open", () => {
  console.log("[client] connected. Ctrl+C to quit.");
  process.stdout.write(">>> ");
});

wsClient.on("message", (data) => {
  process.stdout.write("\n" + data.toString() + "\n>>> ");
});

rl.on("line", (line) => {
  wsClient.send(line);
  process.stdout.write(">>> ");
});

wsClient.on("close", () => {
  console.log("\n[client] disconnected.");
  process.exit(0);
});

