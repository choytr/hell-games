import { createBrowserRouter } from 'react-router'
import PlayLayout from '@/layouts/PlayLayout'
import Landing from '@/pages/Landing'
import PlayIndex from '@/pages/play/PlayIndex'
import RockPaperScissors from '@/pages/play/RockPaperScissors'
import NotFound from '@/errors/NotFound'
import ErrorPage from '@/errors/ErrorPage'
import SocketTest from '@/pages/SocketTest'

const router = createBrowserRouter([
  {
    path: '/',
    Component: Landing,
    ErrorBoundary: ErrorPage,
  },
  {
    path: '/play',
    Component: PlayLayout,
    ErrorBoundary: ErrorPage,
    children: [
      {
        index: true,
        Component: PlayIndex,
      },
      {
        path: 'rock-paper-scissors',
        Component: RockPaperScissors,
      },
    ],
  },
  {
    path: '/socket-test',
    Component: SocketTest,
    ErrorBoundary: ErrorPage,
  },
  {
    path: '*',
    Component: NotFound,
  },
])

export { router }
