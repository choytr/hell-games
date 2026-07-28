import { cn } from "@/utils/helpers"
import type { RPSChoice } from "@hell-games/games"

const UserChoiceButton = ({
  className,
  choice,
  onClick,
  disabled,
}: {
  className?: string,
  choice: RPSChoice,
  onClick?: (choice: RPSChoice) => void,
  disabled?: boolean,
}) => {
  return (
    <button
      className={cn(className, "hover:cursor-pointer first-letter:uppercase border px-6 py-2 rounded-lg bg-white/2 border-white/6 hover:bg-white/6")}
      disabled={disabled}
      onClick={() => onClick?.(choice)}
    >
      {choice}
    </button>
  )
}

export default UserChoiceButton
