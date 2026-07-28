import { useState, type SubmitEvent } from "react"
import { useSocket } from "@/hooks/useSocket"

// Scratch page for Stage 0. Rooms replace it in Stage 1.
const SOCKET_URL = import.meta.env.VITE_BACKEND_URL.replace(/^http/, "ws")

const statusColor = {
  connecting: "text-yellow-400",
  open: "text-green-400",
  closed: "text-red-400",
} as const

export default function SocketTest() {
  const { status, messages, send } = useSocket(SOCKET_URL)
  const [draft, setDraft] = useState("")

  const onSubmit = (event: SubmitEvent) => {
    event.preventDefault()
    if (!draft.trim()) return
    send(draft)
    setDraft("")
  }

  return (
    <div className="flex flex-col gap-6 p-8 max-w-xl mx-auto min-h-dvh">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">Socket test</h1>
        <p className="text-sm">
          <span className="text-muted">{SOCKET_URL}</span>{" "}
          <span className={statusColor[status]}>&bull; {status}</span>
        </p>
      </header>

      <form onSubmit={onSubmit} className="flex gap-2">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Send a message"
          className="flex-1 rounded-lg border border-white/6 bg-white/2 px-3 py-2 outline-none focus:border-white/20"
        />
        <button
          type="submit"
          disabled={status !== "open"}
          className="rounded-lg bg-accent px-4 py-2 font-medium hover:cursor-pointer hover:bg-accent/90 disabled:opacity-40 disabled:hover:cursor-not-allowed"
        >
          Send
        </button>
      </form>

      <div className="flex flex-col gap-2">
        <div className="text-muted text-sm">Received from server</div>
        {messages.length === 0 ? (
          <div className="text-muted text-sm italic">nothing yet</div>
        ) : (
          <ul className="flex flex-col gap-1">
            {messages.map((message, index) => (
              <li key={index} className="rounded bg-white/2 px-3 py-2 font-mono text-sm">
                {message}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
