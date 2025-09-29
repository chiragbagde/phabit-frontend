import { useCallback } from 'react'
import { useAppDispatch } from '../store/hooks'
import { openModal } from '../features/habits/slice'
import type { Habit } from '../types/habit'

export const useHabitsModal = () => {
  const dispatch = useAppDispatch()

  const openCreate = useCallback(() => {
    dispatch(openModal({ mode: 'create' }))
  }, [dispatch])

  const openEdit = useCallback(
    (habit: Habit) => {
      dispatch(openModal({ mode: 'edit', habit }))
    },
    [dispatch],
  )

  return { openCreate, openEdit }
}

