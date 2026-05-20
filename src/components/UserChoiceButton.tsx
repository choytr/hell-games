

const UserChoiceButton = ({
  choice,
  onClick,
  disabled,
}: {
  choice: string,
  onClick?: (choice: string) => void,
  disabled?: boolean,
}) => {
  return (
    <button className="hover:cursor-pointer" disabled={disabled} onClick={() => onClick?.(choice)}>{choice}</button>
  )
}

export default UserChoiceButton
