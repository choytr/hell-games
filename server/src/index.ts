import dotenv from "dotenv"
dotenv.config({
  quiet: true
});

import { createServer } from "node:http"
import express from "express"
import cors from "cors"
import { WebSocketServer } from "ws"
import { playRouter } from "./routes/play.routes.js";
import { registerSocketHandlers } from "./sockets/index.js";

const app = express()
const port = process.env.PORT

const allowedOrigins =
  process.env.FRONTEND_URL ?
    [
      process.env.FRONTEND_URL,
    ] : [
      "http://localhost:5173",
    ]

app.use(cors({
  origin: allowedOrigins,
}))

app.use(express.json())

app.use('/play', playRouter)

// Express normally creates this HTTP server for us inside app.listen(). We create
// it ourselves because the WebSocket server needs a reference to it: a WebSocket
// connection starts life as an ordinary HTTP request asking to be upgraded, and
// that request arrives here before Express ever sees it.
const httpServer = createServer(app)

const wss = new WebSocketServer({ server: httpServer })
registerSocketHandlers(wss)

httpServer.listen(port, () => {
  console.log(`Hell Games server listening on port ${port}`)
})
