import dotenv from "dotenv";
dotenv.config({
  quiet: true
});

import express from "express";



const app = express();
const port = process.env.PORT;

app.get('/', (req, res) => {
  res.send('Rock-paper-scissors API.');
});

app.listen(port, () => {
  console.log(`RPS app listening on port ${port}`);
});
