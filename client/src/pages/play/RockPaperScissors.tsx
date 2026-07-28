import UserChoiceButton from "@/components/UserChoiceButton"
import { useState } from "react"
import type { RPSChoice, RPSComputerResult } from "@hell-games/games"

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

const Play = () => {
  const [gamePlaying, setGamePlaying] = useState(false)
  const [userChoice, setUserChoice] = useState<RPSChoice | null>(null)
  const [computerChoice, setComputerChoice] = useState<RPSChoice | null>(null)
  const [disableButtons, setDisableButtons] = useState(false)
  const [gameResultText, setGameResultText] = useState("")
  const [userScore, setUserScore] = useState(0)
  const [computerScore, setComputerScore] = useState(0)

  const onClickPlay = () => {
    setGamePlaying(true)
    setUserScore(0)
    setComputerScore(0)
  }

  const onClickChoiceButton = async (choice: RPSChoice) => {
    if (disableButtons) return

    setDisableButtons(true)
    setUserChoice(choice)
    setComputerChoice(null)
    setGameResultText("")

    for (let i = 3; i >= 1; i--) {
      setGameResultText(`${i}...`)
      await sleep(1000)
    }

    setGameResultText("Thinking...")

    const res = await fetch(
      `${import.meta.env.VITE_BACKEND_URL}/play/computer`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ choice }),
      }
    )

    if (!res.ok) throw new Error("Failed request")

    const {
      computerChoice,
      outcome
    }: RPSComputerResult = await res.json()

    setComputerChoice(computerChoice)
    if (outcome === "draw") {
      setGameResultText("You tied!")
    } else if (outcome === "player1") {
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
      {!gamePlaying ? (
        <div className="flex flex-col h-dvh justify-center items-center gap-4">
          <button
            className="px-6 py-2 rounded-full text-xl font-bold bg-accent hover:cursor-pointer hover:bg-accent/90"
            onClick={onClickPlay}
          >
            Play
          </button>
        </div>
      ) : (
        <div className="flex flex-col h-dvh items-center justify-center gap-12 p-6">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center w-full max-w-xl">

            {/* LEFT SIDE (User) */}
            <div className="flex flex-col items-center gap-4">
              <h1 className="text-lg font-bold">You: {userScore}</h1>

              <div className="text-2xl">
                {userChoice ?? "—"}
              </div>
            </div>

            {/* MIDDLE LINE */}
            <div className="flex justify-center">
              <div className="h-72 w-px bg-gray-500" />
            </div>

            {/* RIGHT SIDE (Computer) */}
            <div className="flex flex-col items-center gap-4">
              <h1 className="text-lg font-bold">Opponent: {computerScore}</h1>

              <div className="text-2xl">
                {computerChoice ?? "—"}
              </div>
            </div>

          </div>

          <div className="flex flex-col gap-2 items-center">
            <div className="text-muted">Choose your weapon</div>

            <div className="flex flex-row gap-4">
              <UserChoiceButton choice="rock" onClick={onClickChoiceButton} disabled={disableButtons} />
              <UserChoiceButton choice="paper" onClick={onClickChoiceButton} disabled={disableButtons} />
              <UserChoiceButton choice="scissors" onClick={onClickChoiceButton} disabled={disableButtons} />
            </div>

            <div className="mt-4 text-lg">{gameResultText}</div>

            <div className="text-sm text-muted min-h-5">
              {computerChoice ? `Computer chose: ${computerChoice}` : ""}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Play
