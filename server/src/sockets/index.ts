import type { WebSocketServer } from "ws"

/**
 * Stage 0: accept a raw WebSocket connection and echo messages back.
 *
 * Everything the `ws` package gives you is here:
 *
 *   wss.on("connection", (socket, req) => ...)   a new client connected
 *   socket.on("message", (data) => ...)          they sent bytes
 *   socket.on("close", () => ...)                connection ended
 *   socket.on("error", (err) => ...)             connection broke
 *   socket.send(text)                            send bytes back
 *
 * That is the whole API surface. There are no rooms, no message types, no
 * routing, no reconnection, and no JSON — those are all things we build (or
 * later, things socket.io builds for us).
 *
 * `data` arrives as a Buffer, not a string. `String(data)` is enough for now;
 * from Stage 1 on, everything crossing this boundary is untrusted input.
 *
 * TODO(you): rename `_wss` to `wss` and register the connection handler.
 * Log connects and disconnects so you can watch the lifecycle, then echo
 * whatever arrives back to the sender.
 */
export function registerSocketHandlers(_wss: WebSocketServer) {
  // your code here
}
