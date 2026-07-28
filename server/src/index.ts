import dotenv from "dotenv"
dotenv.config({
  quiet: true
});

import express from "express"
import cors from "cors"
import { playRouter } from "./routes/play.routes.js";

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

app.listen(port, () => {
  console.log(`RPS app listening on port ${port}`)
})
