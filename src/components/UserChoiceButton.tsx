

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
    <button disabled={disabled} onClick={() => onClick?.(choice)}>{choice}</button>
  )
}

export default UserChoiceButton
