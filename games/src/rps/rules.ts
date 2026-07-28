import { RPS_CHOICES, type RPSChoice, type RPSOutcome } from "./types.js"

const BEATS: Record<RPSChoice, RPSChoice> = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper",
}

export function isRPSChoice(value: unknown): value is RPSChoice {
  return RPS_CHOICES.some(choice => choice === value)
}

export function getRandomRPSChoice(): RPSChoice {
  const index = Math.floor(Math.random() * RPS_CHOICES.length)
  const choice = RPS_CHOICES[index]
  if (!choice) throw new Error("Invalid random choice generated")
  return choice
}

export function determineRPSOutcome(player1: RPSChoice, player2: RPSChoice): RPSOutcome {
  if (player1 === player2) return "draw"
  return BEATS[player1] === player2 ? "player1" : "player2"
}
