import { useNavigate, useRouteError } from 'react-router'

export default function ErrorPage() {
  const error = useRouteError()
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-dvh items-center justify-center gap-4">
      <h1 className="text-4xl font-extrabold">Something went wrong</h1>
      <p className="text-gray-300 text-sm">
        {error instanceof Error ? error.message : 'An unexpected error occurred.'}
      </p>
      <button
        className="px-4 py-2 rounded-full bg-accent text-sm font-medium"
        onClick={() => navigate('/')}
      >
        Go home
      </button>
    </div>
  )
}
