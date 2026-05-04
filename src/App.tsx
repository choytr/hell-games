import './App.css'

const choices = {
    ROCK: "rock",
    PAPER: "paper",
    SCISSORS: "scissors",
}

function sleep(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms))
}

function generateRandomChoice() {
    const choicesArray = Object.values(choices)
    const numChoices = choicesArray.length
    const randomChoice = Math.floor(Math.random() * (numChoices))
    return choicesArray[randomChoice]
}

// returns the winning choice
function evaluateWinner(c1: string, c2: string) {
    if (c1 === "rock") {
        if (c2 === "scissors") return c1
        if (c2 === "paper") return c2
    }
    if (c1 === "paper") {
        if (c2 === "rock") return c1
        if (c2 === "scissors") return c2
    }
    if (c1 === "scissors") {
        if (c2 === "paper") return c1
        if (c2 === "rock") return c2
    }
    return null
}



function App() {
  function startGame() {
    let userChoice = null
    let promptText = "Enter your choice:"

    do {
        userChoice = prompt(promptText)
        if (!userChoice || !choices[userChoice.toUpperCase()]) {
            promptText = "Invalid choice, try again:"
            userChoice = null
        }
    } while (!userChoice)
    userChoice = userChoice.toLowerCase()

    async function play() {
        const computerChoice = generateRandomChoice()
        const result = evaluateWinner(userChoice, computerChoice)

        console.log(`You picked: ${userChoice}! Playing in:`)
        await sleep(1000)
        for (let i = 3; i >= 1; i--) {
            console.log(`${i}...`)
            await sleep(1000)
        }

        console.log(`Your choice: ${userChoice} | The computer's choice: ${computerChoice}`)
        if (result === null) {
            console.log("You tied!")
        } else if (result === userChoice) {
            console.log("You won!")
        } else {
            console.log("You lost!")
        }
    }

    play()
  }

  return (
    <>
      <button onClick={startGame}>play</button>
    </>
  )
}

export default App
