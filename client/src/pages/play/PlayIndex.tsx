import { Link } from "react-router";

export default function PlayIndex() {
  return (
    <>
      <h1>Games</h1>
      <Link to="/play/rock-paper-scissors" className="hover:underline">
        Play Rock Paper Scissors
      </Link>
    </>
  )
}
