import { Button, ButtonGroup } from '@mui/material'
import { useHabitsModal } from '../hooks/useHabitsModal'

type Props = {
  onCreate?: () => void
}

export const HabitToolbar = ({ onCreate }: Props = {}) => {
  const { openCreate } = useHabitsModal()

  return (
    <ButtonGroup variant="contained">
      <Button
        onClick={() => {
          openCreate()
          onCreate?.()
        }}
      >
        New Habit
      </Button>
    </ButtonGroup>
  )
}

