import { Router } from "express"
import { generateRandomChoice, evaluateWinner } from "@/rps/rps"

const playRouter = Router()

playRouter.post('/computer', (req, res) => {
  const userChoice = req.body.choice
  const computerChoice = generateRandomChoice()
  const winner = evaluateWinner(userChoice, computerChoice)
  res.json({
    userChoice,
    computerChoice,
    winner
  })
})

export { playRouter }
