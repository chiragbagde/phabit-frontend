import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Habit, HabitCreateInput, HabitUpdateInput } from '../../types/habit'
import {
  getHabits,
  createHabit as createHabitRequest,
  updateHabit as updateHabitRequest,
  deleteHabit as deleteHabitRequest,
} from '../../services/apis.service'
import type { AxiosError } from 'axios'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'

const toFetchError = (error: AxiosError): FetchBaseQueryError => ({
  status: error.response?.status ?? 500,
  data: error.response?.data ?? error.message,
})

export const habitsApi = createApi({
  reducerPath: 'habitsApi',
  baseQuery: fakeBaseQuery(),
  tagTypes: ['Habits'],
  endpoints: (builder) => ({
    habits: builder.query<Habit[], void>({
      queryFn: async () => {
        try {
          return { data: await getHabits() }
        } catch (error) {
          return { error: toFetchError(error as AxiosError) }
        }
      },
      providesTags: (result) =>
        result
          ? [...result.map(({ id }) => ({ type: 'Habits' as const, id })), { type: 'Habits', id: 'LIST' }]
          : [{ type: 'Habits', id: 'LIST' }],
    }),
    createHabit: builder.mutation<Habit, HabitCreateInput>({
      queryFn: async (data) => {
        try {
          return { data: await createHabitRequest(data) }
        } catch (error) {
          return { error: toFetchError(error as AxiosError) }
        }
      },
      invalidatesTags: [{ type: 'Habits', id: 'LIST' }],
    }),
    updateHabit: builder.mutation<Habit, { id: string; data: HabitUpdateInput }>({
      queryFn: async ({ id, data }) => {
        try {
          return { data: await updateHabitRequest(id, data) }
        } catch (error) {
          return { error: toFetchError(error as AxiosError) }
        }
      },
      invalidatesTags: (result, error, { id }) => {
        void result
        void error
        return [{ type: 'Habits', id }]
      },
    }),
    deleteHabit: builder.mutation<void, string>({
      queryFn: async (id) => {
        try {
          await deleteHabitRequest(id)
          return { data: undefined }
        } catch (error) {
          return { error: toFetchError(error as AxiosError) }
        }
      },
      invalidatesTags: (result, error, id) => {
        void result
        void error
        return [{ type: 'Habits', id }, { type: 'Habits', id: 'LIST' }]
      },
    }),
  }),
})

export const { useHabitsQuery, useCreateHabitMutation, useUpdateHabitMutation, useDeleteHabitMutation } = habitsApi

