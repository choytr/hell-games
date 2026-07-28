import { Router } from "express"
import {
  getRandomRPSChoice,
  determineRPSOutcome,
  isRPSChoice,
  type RPSComputerResult,
} from "@hell-games/games"

const playRouter = Router()

playRouter.post('/computer', (req, res) => {
  const userChoice = req.body.choice

  if (!isRPSChoice(userChoice)) {
    res.status(400).json({ error: "Invalid choice" })
    return
  }

  const computerChoice = getRandomRPSChoice()

  const result: RPSComputerResult = {
    userChoice,
    computerChoice,
    outcome: determineRPSOutcome(userChoice, computerChoice),
  }

  res.json(result)
})

export { playRouter }
