export const choices: {
  [choice: string]: {
    beats: string,
    loses: string
  }
} = {
  "rock": {
    beats: "scissors",
    loses: "paper"
  },
  "paper": {
    beats: "rock",
    loses: "scissors"
  },
  "scissors": {
    beats: "paper",
    loses: "rock"
  }
}

export function generateRandomChoice() {
  const choicesArray = Object.keys(choices)
  const numChoices = choicesArray.length
  const randomChoice = Math.floor(Math.random() * (numChoices))
  const winner = choicesArray[randomChoice]
  if (!winner) throw new Error("Invalid random choice generated")
  return winner
}

// returns the winning choice
export function evaluateWinner(c1: string, c2: string) {
  if (!choices[c1] || !choices[c2]) return null
  if (choices[c1].beats === c2) {
    return c1
  }
  if (choices[c1].loses === c2) {
    return c2
  }
  return null
}
