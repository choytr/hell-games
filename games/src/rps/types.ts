export const RPS_CHOICES = ["rock", "paper", "scissors"] as const

export type RPSChoice = typeof RPS_CHOICES[number]

export type RPSOutcome = "player1" | "player2" | "draw"
