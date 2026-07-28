import { Router } from "express"
import { getRandomRPSChoice, determineRPSOutcome, isRPSChoice } from "@hell-games/games"

const playRouter = Router()

playRouter.post('/computer', (req, res) => {
  const userChoice = req.body.choice

  if (!isRPSChoice(userChoice)) {
    res.status(400).json({ error: "Invalid choice" })
    return
  }

  const computerChoice = getRandomRPSChoice()
  const outcome = determineRPSOutcome(userChoice, computerChoice)
  const winner = outcome === "draw" ? null : outcome === "player1" ? "user" : "computer"

  res.json({
    userChoice,
    computerChoice,
    winner
  })
})

export { playRouter }
