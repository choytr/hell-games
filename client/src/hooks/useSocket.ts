import { useCallback, useEffect, useRef, useState } from "react"

type SocketStatus = "connecting" | "open" | "closed"

/**
 * Minimal wrapper around the browser's native WebSocket.
 *
 * Note there is no library here — `WebSocket` is built into every browser, so
 * `ws` is a server-only dependency.
 */
export function useSocket(url: string) {
  const [status, setStatus] = useState<SocketStatus>("connecting")
  const [messages, setMessages] = useState<string[]>([])
  const socketRef = useRef<WebSocket | null>(null)

  useEffect(() => {
    const socket = new WebSocket(url)
    socketRef.current = socket

    socket.addEventListener("open", () => setStatus("open"))
    socket.addEventListener("close", () => setStatus("closed"))
    socket.addEventListener("message", (event) => {
      setMessages((previous) => [...previous, String(event.data)])
    })

    return () => socket.close()
  }, [url])

  const send = useCallback((text: string) => {
    const socket = socketRef.current
    if (socket?.readyState === WebSocket.OPEN) socket.send(text)
  }, [])

  return { status, messages, send }
}
