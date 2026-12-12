# Real-time chat app

A chat app that runs in your terminal: one Node.js WebSocket server, and any number of clients that send and receive messages instantly.

▶ **Watch the video:** [Build a Real-Time Chat App with WebSockets in 8 Minutes (Node.js)](https://www.youtube.com/watch?v=nTZUCbLJgYY) · Episode 01

[![Build a real-time chat app in 8 minutes](thumbnail.png)](https://www.youtube.com/watch?v=nTZUCbLJgYY)

## What you'll build

- A **server** (`server.js`) that accepts WebSocket connections, remembers every connected client, and sends each message it receives to all of them.
- A **client** (`client.js`) that connects to the server, reads what you type, and prints messages from everyone else as they arrive.

Unlike a normal web request, a WebSocket stays open, so the server can push messages to clients the moment they happen, with no polling.

## Requirements

- [Node.js](https://nodejs.org) 18 or newer (check with `node -v`)

## Run it

Install the one dependency, [`ws`](https://www.npmjs.com/package/ws):

```bash
cd coding/realtime-chat-app
npm install
```

Open **three terminals** in this folder.

**Terminal 1: the server**

```bash
npm run server
```
```
Chat server running at ws://localhost:8080
```

**Terminals 2 and 3: clients**

```bash
npm run client
```
```
[client] connected. Ctrl+C to quit.
>>>
```

Type in either client and press **Enter**: the message appears in both. The server terminal shows how many clients are connected. Press **Ctrl+C** in a client to leave.

(`npm run server` and `npm run client` are shortcuts for `node server.js` and `node client.js`, which is what the video uses.)

## How it works

| Video chapter | File | What happens |
| --- | --- | --- |
| 0:20 Setup | `package.json` | `npm init -y`, then `npm install ws` |
| 0:52 The server | `server.js` | Start a WebSocket server on port 8080 (`ws://localhost:8080`) |
| | `server.js` | Keep every connected client in a `Set`, so nobody is stored twice |
| | `server.js` | On `message`: loop over the set and send to every client whose `readyState` is `WebSocket.OPEN` |
| | `server.js` | On `close`: remove that client from the set |
| 3:31 The client | `client.js` | Connect to `ws://localhost:8080` |
| | `client.js` | `readline` reads each line you type and sends it |
| | `client.js` | Incoming messages are printed, then the `>>>` prompt is redrawn so typing stays clean |
| 6:15 Debug | `server.js` line 22 | The bug from the video: `clients.readyState` (the whole set) instead of `client.readyState` (one client). A `Set` has no `readyState`, so the check was never true and no message was sent. One letter fixes it. |

## Common problems

**`Error: listen EADDRINUSE: address already in use :::8080`**: another server is already running on port 8080, often one you started earlier. Stop it with Ctrl+C in its terminal, or close that terminal.

**`Error: connect ECONNREFUSED 127.0.0.1:8080`** when starting a client: the server isn't running. Start it in its own terminal first.

**`Cannot find module 'ws'`**: run `npm install` in this folder.

**Messages don't show up in other clients**: check line 22 of `server.js` says `client.readyState`, not `clients.readyState` (see 6:15 in the video).

## Next video

Part 2 turns this into a chat **website** with HTML and CSS. Coming soon.

[← Coding](../README.md) · [All projects](../../README.md)
