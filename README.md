# WebSocket Broadcast Console

A minimal, real-time WebSocket demo: one server broadcasts every message to all connected clients. Built to learn WebSockets with a clean UI and zero framework dependency.

![Node](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=node.js)
![WebSocket](https://img.shields.io/badge/WebSocket-ws-010101?style=flat-square)
![License](https://img.shields.io/badge/license-ISC-blue?style=flat-square)

---

## What it does

- **Server** (Node + `ws`) runs on `ws://localhost:8080`, accepts connections, and **broadcasts** every incoming message to every connected client.
- **Client** (single HTML file) connects to the server, shows connection status, lets you type and send messages, and streams a live log of sent/received/system events.

Open multiple browser tabs (or windows), start the server, and watch messages appear everywhere in real time—no refresh, no polling.

---

## Quick start

```bash
# Clone and enter the repo
git clone https://github.com/Maulik176/websockets-learning.git
cd websockets-learning

# Install dependencies
npm install

# Start the server
npm run dev
```

Then open `index.html` in your browser (double-click or `open index.html`). The page will connect to `ws://localhost:8080` and you can start sending messages.

---

## Project structure

| File | Purpose |
|------|---------|
| `server.js` | WebSocket server on port 8080; broadcasts each message to all clients |
| `index.html` | Single-page client: connection status, send form, live log |
| `package.json` | Depends on `ws`; script `npm run dev` runs server with `--watch` |

---

## How it works

1. **Server** creates a `WebSocketServer` on port 8080. On each client connection it listens for `message` events; when one arrives, it loops over `wss.clients` and sends a broadcast string (e.g. `Server Broadcast: <your message>`) to every client with `readyState === WebSocket.OPEN`.
2. **Client** creates a `new WebSocket("ws://localhost:8080")` and uses `addEventListener` for `open`, `message`, `error`, and `close`. The form submits the input via `socket.send()` and the log is updated for both sent and received messages.

No database, no auth—just raw WebSocket broadcast for learning and local experimentation.

---

## Tech stack

- **Server:** Node.js, [ws](https://github.com/websockets/ws) (WebSocket library)
- **Client:** Vanilla HTML, CSS, and JavaScript (no build step, no React/Vue/etc.)
- **Fonts:** Outfit (UI), JetBrains Mono (log) via Google Fonts

---

## Tips

- Use **multiple tabs** (or windows) to see broadcast: send from one, see the same message in all.
- If the client shows “Connection error”, make sure the server is running (`npm run dev`) and nothing else is using port 8080.
- `npm run dev` uses `node --watch` so server restarts automatically when you change `server.js`.

---

## License

ISC
