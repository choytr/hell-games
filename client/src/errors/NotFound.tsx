import { useNavigate } from 'react-router'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-dvh items-center justify-center gap-4">
      <h1 className="text-4xl font-extrabold">404</h1>
      <p className="text-gray-300">Page not found.</p>
      <button
        className="px-4 py-2 rounded-full bg-accent text-sm font-medium hover:cursor-pointer hover:bg-accent/90"
        onClick={() => navigate('/')}
      >
        Go to home
      </button>
    </div>
  )
}
