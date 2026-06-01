import UserChoiceButton from '@/components/UserChoiceButton'
import { useState } from 'react'

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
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

    const data = await fetch(`${import.meta.env.VITE_BACKEND_URL}/play/computer`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ choice })
    }).then(res => res.json())

    for (let i = 3; i >= 1; i--) {
      setGameResultText(`${i}...`)
      await sleep(1000)
    }

    const {
      computerChoice,
      winner
    } = data

    setComputerChoice(computerChoice)
    if (winner === null) {
      setGameResultText("You tied!")
    } else if (winner === choice) {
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
      <h1>Rock Paper Scissors</h1>
      {!gamePlaying && (
        <>
          <button className="hover:cursor-pointer" onClick={onClickPlay}>Play</button>
        </>
      )}
      {gamePlaying && (
        <>
          <div className="my-2">
            Your score: {userScore} <br />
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
