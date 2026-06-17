import { Card, CardContent, CardActions, Typography, Chip, Button, Stack, Box } from '@mui/material'
import dayjs from 'dayjs'
import utc from 'dayjs-plugin-utc'
import type { Habit } from '../types/habit'
import { useHabitsModal } from '../hooks/useHabitsModal'
import { useHabitStatsQuery, useCompleteHabitMutation } from '../features/habits/api'
import { useToastContext } from '../providers/ToastProvider'
import { useState } from 'react'

dayjs.extend(utc)

type Props = {
  habit: Habit
  onDelete: (habit: Habit) => Promise<void>
  deleting: boolean
}

export const HabitCard = ({ habit, onDelete, deleting }: Props) => {
  const { openEdit } = useHabitsModal()
  const { showToast } = useToastContext()
  const { data: stats } = useHabitStatsQuery(habit.id)
  const [completeHabit, { isLoading: completing }] = useCompleteHabitMutation()
  const [confirmOpen, setConfirmOpen] = useState(false)

  const confirmDelete = async () => {
    await onDelete(habit)
    setConfirmOpen(false)
  }

  const handleComplete = async () => {
    try {
      await completeHabit({ id: habit.id }).unwrap()
      showToast('Nice! Completion logged', 'success')
    } catch {
      showToast('Failed to log completion', 'error')
    }
  }

  return (
    <>
      <Card variant="outlined">
        <CardContent>
          <Stack spacing={1.5}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h5">{habit.title}</Typography>
              <Chip label={`${habit.targetCount} ${habit.frequency}`} />
            </Stack>
            {habit.description && <Typography color="text.secondary">{habit.description}</Typography>}
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              <Chip label={habit.timeOfDay} variant="outlined" />
              {habit.category && <Chip label={habit.category} variant="outlined" />}
              {stats && stats.currentStreak > 0 && (
                <Chip color="warning" label={`🔥 ${stats.currentStreak} day streak`} />
              )}
              {stats && stats.longestStreak > 0 && (
                <Chip variant="outlined" label={`Best: ${stats.longestStreak}`} />
              )}
            </Stack>
            <Typography variant="body2" color="text.secondary">
              Starts {dayjs(habit.startDate).format('MMM D, YYYY')}
              {habit.endDate && ` • Ends ${dayjs(habit.endDate).format('MMM D, YYYY')}`}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Reminder at {dayjs(habit.reminderAt).format('h:mm A')}
            </Typography>
          </Stack>
        </CardContent>
        <CardActions>
          <Button size="small" variant="contained" disabled={completing} onClick={handleComplete}>
            {completing ? 'Saving…' : 'Mark done'}
          </Button>
          <Button size="small" onClick={() => openEdit(habit)}>Edit</Button>
          <Button size="small" color="error" disabled={deleting} onClick={() => setConfirmOpen(true)}>Delete</Button>
        </CardActions>
      </Card>
      {confirmOpen && (
        <Box
          position="fixed"
          style={{ inset: 0 }}
          display="flex"
          alignItems="center"
          justifyContent="center"
          zIndex={1300}
          sx={{
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            backgroundColor: 'rgba(4,5,7,0.78)',
          }}
        >
          <Box bgcolor="background.paper" padding={4} borderRadius={2} minWidth={320} maxWidth={420} display="flex" flexDirection="column" gap={3} boxShadow={20} border={`1px solid rgba(255,255,255,0.16)`}>
            <Box>
              <Typography variant="h6" textAlign="center">Delete Habit</Typography>
              <Typography variant="body2" color="text.secondary" marginTop={1} textAlign="center">
                Delete {habit.title}? This action cannot be undone.
              </Typography>
            </Box>
            <Stack direction="row" justifyContent="center" spacing={2}>
              <Button onClick={() => setConfirmOpen(false)} disabled={deleting}>Cancel</Button>
              <Button color="error" onClick={confirmDelete} disabled={deleting}>Delete</Button>
            </Stack>
          </Box>
        </Box>
      )}
    </>
  )
}

