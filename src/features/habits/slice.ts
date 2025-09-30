import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Habit } from '../../types/habit'

type HabitModalState = {
  open: boolean
  mode: 'create' | 'edit'
  habit?: Habit
}

const initialState: HabitModalState = {
  open: false,
  mode: 'create',
}

const slice = createSlice({
  name: 'habits',
  initialState,
  reducers: {
    openModal: (state, action: PayloadAction<{ mode: 'create' | 'edit'; habit?: Habit }>) => {
      void state
      return {
        open: true,
        mode: action.payload.mode,
        habit: action.payload.habit,
      }
    },
    closeModal: () => initialState,
  },
})

export const habitsReducer = slice.reducer
export const { openModal, closeModal } = slice.actions
export const selectModalState = (state: { habits: HabitModalState }) => state.habits

