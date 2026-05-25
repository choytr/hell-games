import UserChoiceButton from '@/components/UserChoiceButton'
import { useState } from 'react'

const choices: {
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

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function generateRandomChoice() {
  const choicesArray = Object.keys(choices)
  const numChoices = choicesArray.length
  const randomChoice = Math.floor(Math.random() * (numChoices))
  return choicesArray[randomChoice]
}

// returns the winning choice
function evaluateWinner(c1: string, c2: string) {
  if (!choices[c1] || !choices[c2]) return null
  if (choices[c1].beats === c2) {
    return c1
  }
  if (choices[c1].loses === c2) {
    return c2
  }
  return null
}

const Play = () => {
  const [gamePlaying, setGamePlaying] = useState<boolean>(false)
  const [userChoice, setUserChoice] = useState<string | null>(null)
  const [computerChoice, setComputerChoice] = useState<string | null>(null)
  const [disableButtons, setDisableButtons] = useState<boolean>(false)
  const [gameResultText, setGameResultText] = useState<string>("")
  const [userScore, setUserScore] = useState<number>(0)
  const [computerScore, setComputerScore] = useState<number>(0)

  const onClickPlay = () => {
    setGamePlaying(true)
  }

  const onClickChoiceButton = async (choice: string) => {
    if (disableButtons) return
    setDisableButtons(true)
    setUserChoice(choice)
    setComputerChoice(null)

    const cc = generateRandomChoice()
    const result = evaluateWinner(choice, cc)

    for (let i = 3; i >= 1; i--) {
      setGameResultText(`${i}...`)
      await sleep(1000)
    }

    setComputerChoice(cc)
    if (result === null) {
      setGameResultText("You tied!")
    } else if (result === choice) {
      setUserScore(score => score + 1)
      setGameResultText("You won!")
    } else {
      setComputerScore(score => score + 1)
      setGameResultText("You lost!")
    }

    setDisableButtons(false)
  }

  return (
    <>
      {!gamePlaying && (
        <>
          <button className="hover:cursor-pointer" onClick={onClickPlay}>Play</button>
        </>
      )}
      {gamePlaying && (
        <>
          <div className="my-2">
            Your score: {userScore} <br/>
            Computer score: {computerScore}
            </div>
          <div className="mb-2">Choose:</div>
          <div className="flex flex-col mb-2">
            <UserChoiceButton choice="rock" onClick={onClickChoiceButton} disabled={disableButtons} />
            <UserChoiceButton choice="paper" onClick={onClickChoiceButton} disabled={disableButtons} />
            <UserChoiceButton choice="scissors" onClick={onClickChoiceButton} disabled={disableButtons} />
          </div>
          <div className="mb-2">
            {userChoice && <>You chose: {userChoice}</>}<br />
            {computerChoice && <>The computer chose: {computerChoice}</>}
          </div>
          <div>
            {gameResultText}
          </div>
        </>
      )}
    </>
  )
}

export default Play
