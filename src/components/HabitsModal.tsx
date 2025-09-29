import { useMemo } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, MenuItem } from '@mui/material'
import { DatePicker, TimePicker } from '@mui/x-date-pickers'
import dayjs, { Dayjs } from 'dayjs'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { selectModalState, closeModal } from '../features/habits/slice'
import { useCreateHabitMutation, useUpdateHabitMutation } from '../features/habits/api'
import type { HabitFormState, TimeOfDay } from '../types/habit'
import { useToastContext } from '../providers/ToastProvider'

const frequencies = ['daily', 'weekly', 'monthly']
const times: TimeOfDay[] = ['morning', 'afternoon', 'evening']

const initialState: HabitFormState = {
  title: '',
  description: '',
  category: '',
  targetCount: 1,
  frequency: 'daily',
  timeOfDay: 'morning',
  reminderAt: dayjs(),
  startDate: dayjs(),
  endDate: null,
}

const hydrate = (state: HabitFormState) => ({
  ...state,
  reminderAt: state.reminderAt ? dayjs(state.reminderAt) : dayjs(),
  startDate: state.startDate ? dayjs(state.startDate) : dayjs(),
  endDate: state.endDate ? dayjs(state.endDate) : null,
})

export const HabitsModal = () => {
  const dispatch = useAppDispatch()
  const modal = useAppSelector(selectModalState)
  const [createHabit, createResult] = useCreateHabitMutation()
  const [updateHabit, updateResult] = useUpdateHabitMutation()
  const { showToast } = useToastContext()

  const state = useMemo(() => {
    if (modal.mode === 'edit' && modal.habit) {
      return hydrate({
        title: modal.habit.title,
        description: modal.habit.description ?? '',
        category: modal.habit.category ?? '',
        targetCount: modal.habit.targetCount,
        frequency: modal.habit.frequency,
        timeOfDay: modal.habit.timeOfDay,
        reminderAt: dayjs(modal.habit.reminderAt),
        startDate: dayjs(modal.habit.startDate),
        endDate: modal.habit.endDate ? dayjs(modal.habit.endDate) : null,
      })
    }
    return hydrate(initialState)
  }, [modal])

  const busy = createResult.isLoading || updateResult.isLoading

  const close = () => dispatch(closeModal())

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    const payload = {
      title: formData.get('title') as string,
      description: (formData.get('description') as string) || undefined,
      category: (formData.get('category') as string) || undefined,
      targetCount: Number(formData.get('targetCount')),
      frequency: formData.get('frequency') as 'daily' | 'weekly' | 'monthly',
      timeOfDay: formData.get('timeOfDay') as TimeOfDay,
      reminderAt: state.reminderAt ? dayjs(state.reminderAt).toISOString() : dayjs().toISOString(),
      startDate: state.startDate ? dayjs(state.startDate).format('YYYY-MM-DD') : dayjs().format('YYYY-MM-DD'),
      endDate: state.endDate ? dayjs(state.endDate).format('YYYY-MM-DD') : undefined,
    }

    try {
      if (modal.mode === 'edit' && modal.habit) {
        await updateHabit({ id: modal.habit.id, data: payload }).unwrap()
        showToast('Habit updated', 'success')
      } else {
        await createHabit(payload).unwrap()
        showToast('Habit created', 'success')
      }
      close()
    } catch (error) {
      showToast('Failed to save habit', 'error')
    }
  }

  return (
    <Dialog open={modal.open} onClose={close} fullWidth maxWidth="sm">
      <DialogTitle>{modal.mode === 'edit' ? 'Edit Habit' : 'New Habit'}</DialogTitle>
      <DialogContent>
        <Box component="form" id="habit-form" onSubmit={submit} marginTop={2}>
          <Stack spacing={2}>
            <TextField name="title" label="Title" defaultValue={state.title} required disabled={busy} />
            <TextField name="description" label="Description" defaultValue={state.description ?? ''} multiline minRows={2} disabled={busy} />
            <TextField name="category" label="Category" defaultValue={state.category ?? ''} disabled={busy} />
            <TextField name="targetCount" label="Target Count" type="number" inputProps={{ min: 1 }} defaultValue={state.targetCount} required disabled={busy} />
            <TextField name="frequency" label="Frequency" select defaultValue={state.frequency} required disabled={busy}>
              {frequencies.map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </TextField>
            <TextField name="timeOfDay" label="Time of Day" select defaultValue={state.timeOfDay} required disabled={busy}>
              {times.map((time) => (
                <MenuItem key={time} value={time}>
                  {time}
                </MenuItem>
              ))}
            </TextField>
            <DatePicker label="Start Date" defaultValue={state.startDate as Dayjs} disabled={busy} slotProps={{ textField: { name: 'startDate' } }} />
            <DatePicker label="End Date" defaultValue={state.endDate as Dayjs | null} disabled={busy} slotProps={{ textField: { name: 'endDate' } }} />
            <TimePicker label="Reminder Time" defaultValue={state.reminderAt as Dayjs} disabled={busy} slotProps={{ textField: { name: 'reminderAt' } }} />
          </Stack>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={close} disabled={busy}>Cancel</Button>
        <Button form="habit-form" type="submit" variant="contained" disabled={busy}>
          {modal.mode === 'edit' ? 'Update' : 'Create'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

