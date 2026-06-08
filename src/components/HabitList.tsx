import { Box, Typography, Divider } from '@mui/material'
import { useState } from 'react'
import { useHabitsQuery, useDeleteHabitMutation } from '../features/habits/api'
import type { Habit } from '../types/habit'
import { HabitCard } from './HabitCard'
import { useToastContext } from '../providers/ToastProvider'

export const HabitList = () => {
  const { data, isLoading, isError } = useHabitsQuery()
  const [deleteHabit] = useDeleteHabitMutation()
  const { showToast } = useToastContext()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  if (isLoading) {
    return <Typography>Loading habits...</Typography>
  }

  if (isError) {
    return <Typography color="error">Failed to load habits. Please try again.</Typography>
  }

  if (!data?.length) {
    return <Typography color="text.secondary">No habits yet. Create your first one!</Typography>
  }

  const handleDelete = async (habit: Habit) => {
    try {
      setDeletingId(habit.id)
      await deleteHabit(habit.id).unwrap()
      showToast('Habit deleted', 'success')
    } catch (error) {
      showToast('Failed to delete habit', 'error')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <Box display="flex" flexDirection="column" gap={3}>
      {data.map((habit, index) => (
        <Box key={habit.id} display="flex" flexDirection="column" gap={2}>
          <HabitCard habit={habit} onDelete={handleDelete} deleting={deletingId === habit.id} />
          {index < data.length - 1 && <Divider />}
        </Box>
      ))}
    </Box>
  )
}

