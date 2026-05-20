import { Link } from "react-router"

function App() {

  return (
    <>
      <main className="p-2 flex-1 bg-background self-center">
        <Link to={"/play"}>Play the game!</Link>
      </main>
    </>
  )
}

export default App
