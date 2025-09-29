import { configureStore } from '@reduxjs/toolkit'
import { habitsApi } from '../features/habits/api'
import { habitsReducer } from '../features/habits/slice'

export const store = configureStore({
  reducer: {
    habits: habitsReducer,
    [habitsApi.reducerPath]: habitsApi.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(habitsApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

