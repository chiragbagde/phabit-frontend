import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'
import type {
  Habit,
  HabitCreateInput,
  HabitUpdateInput,
  HabitStats,
  HabitsOverview,
  HabitCompletion,
} from '../../types/habit'
import {
  getHabits,
  createHabit as createHabitRequest,
  updateHabit as updateHabitRequest,
  deleteHabit as deleteHabitRequest,
  getOverview as getOverviewRequest,
  getHabitStats as getHabitStatsRequest,
  completeHabit as completeHabitRequest,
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
  tagTypes: ['Habits', 'Stats', 'Overview'],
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
      invalidatesTags: [{ type: 'Habits', id: 'LIST' }, { type: 'Overview', id: 'OVERVIEW' }],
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
        return [
          { type: 'Habits', id },
          { type: 'Habits', id: 'LIST' },
          { type: 'Stats', id },
          { type: 'Overview', id: 'OVERVIEW' },
        ]
      },
    }),
    overview: builder.query<HabitsOverview, void>({
      queryFn: async () => {
        try {
          return { data: await getOverviewRequest() }
        } catch (error) {
          return { error: toFetchError(error as AxiosError) }
        }
      },
      providesTags: [{ type: 'Overview', id: 'OVERVIEW' }],
    }),
    habitStats: builder.query<HabitStats, string>({
      queryFn: async (id) => {
        try {
          return { data: await getHabitStatsRequest(id) }
        } catch (error) {
          return { error: toFetchError(error as AxiosError) }
        }
      },
      providesTags: (result, error, id) => {
        void result
        void error
        return [{ type: 'Stats', id }]
      },
    }),
    completeHabit: builder.mutation<HabitCompletion, { id: string; note?: string }>({
      queryFn: async ({ id, note }) => {
        try {
          return { data: await completeHabitRequest(id, note) }
        } catch (error) {
          return { error: toFetchError(error as AxiosError) }
        }
      },
      invalidatesTags: (result, error, { id }) => {
        void result
        void error
        return [{ type: 'Stats', id }, { type: 'Overview', id: 'OVERVIEW' }]
      },
    }),
  }),
})

export const {
  useHabitsQuery,
  useCreateHabitMutation,
  useUpdateHabitMutation,
  useDeleteHabitMutation,
  useOverviewQuery,
  useHabitStatsQuery,
  useCompleteHabitMutation,
} = habitsApi

