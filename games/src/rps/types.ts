export const RPS_CHOICES = ["rock", "paper", "scissors"] as const

export type RPSChoice = typeof RPS_CHOICES[number]

export type RPSOutcome = "player1" | "player2" | "draw"

/** Result of one round against the computer, where the user is player1. */
export type RPSComputerResult = {
  userChoice: RPSChoice
  computerChoice: RPSChoice
  outcome: RPSOutcome
}
