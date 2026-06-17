import { useEffect } from 'react'
import { Box, Typography } from '@mui/material'
import { HabitToolbar } from '../components/HabitToolbar'
import { HabitList } from '../components/HabitList'
import { HabitOverview } from '../components/HabitOverview'
import { useToastContext } from '../providers/ToastProvider'

type HabitsPageProps = {
  toast?: {
    message: string
    severity?: 'success' | 'error' | 'info'
  }
}

export const HabitsPage = ({ toast }: HabitsPageProps = {}) => {
  const { showToast } = useToastContext()

  useEffect(() => {
    if (toast?.message) {
      showToast(toast.message, toast.severity)
    }
  }, [toast, showToast])

  return (
    <Box display="flex" flexDirection="column" gap={4}>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h4">Habits</Typography>
        <HabitToolbar />
      </Box>
      <HabitOverview />
      <HabitList />
    </Box>
  )
}

