import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Habit, HabitCreateInput, HabitUpdateInput } from '../../types/habit'

const baseUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api'

export const habitsApi = createApi({
  reducerPath: 'habitsApi',
  baseQuery: fetchBaseQuery({ baseUrl }),
  tagTypes: ['Habits'],
  endpoints: (builder) => ({
    habits: builder.query<Habit[], void>({
      query: () => '/habits',
      providesTags: (result) =>
        result
          ? [...result.map(({ id }) => ({ type: 'Habits' as const, id })), { type: 'Habits', id: 'LIST' }]
          : [{ type: 'Habits', id: 'LIST' }],
    }),
    createHabit: builder.mutation<Habit, HabitCreateInput>({
      query: (data) => ({ url: '/habits', method: 'POST', body: data }),
      invalidatesTags: [{ type: 'Habits', id: 'LIST' }],
    }),
    updateHabit: builder.mutation<Habit, { id: string; data: HabitUpdateInput }>({
      query: ({ id, data }) => ({ url: `/habits/${id}`, method: 'PATCH', body: data }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Habits', id }],
    }),
    deleteHabit: builder.mutation<void, string>({
      query: (id) => ({ url: `/habits/${id}`, method: 'DELETE' }),
      invalidatesTags: (result, error, id) => [{ type: 'Habits', id }, { type: 'Habits', id: 'LIST' }],
    }),
  }),
})

export const { useHabitsQuery, useCreateHabitMutation, useUpdateHabitMutation, useDeleteHabitMutation } = habitsApi

