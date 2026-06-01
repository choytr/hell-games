import { useNavigate } from "react-router"

const games = [
  {
    id: 'rps',
    title: 'Rock Paper Scissors',
    path: '/play/rock-paper-scissors',
    description: 'The ultimate guessing game.'
  },
  // {
  //   id: 'tictactoe',
  //   title: 'Tic Tac Toe',
  //   path: '/play/tictactoe',
  //   description: 'The classic strategy game.'
  // }
]

function App() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-dvh items-center justify-center p-6 gap-8">
      <header className="flex flex-col gap-2 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold">Hell Games</h1>
        <p className="text-lg text-gray-300">Time wasters for those stuck in game decision purgatory.</p>
      </header>
      <main className="w-full max-w-4xl">
        <div
          className={`grid gap-6 ${games.length > 1 ? "sm:grid-cols-2" : "grid-cols-1"} justify-items-center`}
        >
          {games.map((g) => (
            <div
              key={g.id}
              className={`flex flex-col gap-3 ${games.length > 1 ? "w-full" : "md:w-1/2"} bg-white/2 border border-white/6 rounded-2xl p-6 shadow-lg hover:-translate-y-1 transition-transform duration-200 text-start`}
            >
              <div className="flex gap-3 items-center justify-between w-full">
                <h2 className="text-2xl font-semibold">{g.title}</h2>
                <button
                  className="px-3 py-1 rounded-full text-sm font-medium bg-accent hover:cursor-pointer hover:bg-accent/90"
                  onClick={() => navigate(g.path)}
                >
                  Play
                </button>
              </div>
              <p className="text-sm text-gray-300">{g.description}</p>
            </div>
          ))}
        </div>
      </main>
      <footer className="mt-8 text-sm text-gray-400">More coming soon!</footer>
    </div>
  )
}

export default App
