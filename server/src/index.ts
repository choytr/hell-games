import dotenv from "dotenv"
dotenv.config({
  quiet: true
});

import express from "express"
import { playRouter } from "./routes/play.routes";

const app = express()
const port = process.env.PORT

app.use(express.json())

app.use('/play', playRouter)

app.listen(port, () => {
  console.log(`RPS app listening on port ${port}`)
})
