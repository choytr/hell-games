import { Outlet } from 'react-router'

export default function PlayLayout() {
  return (
    <div className="flex flex-col min-h-dvh">
      {/* <header>Hell Games</header> */}
      <main className="flex-1">
        <Outlet />
      </main>
      {/* <footer>Footer</footer> */}
    </div>
  )
}
