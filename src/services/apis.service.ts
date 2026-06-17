import axios from 'axios'
import type {
  Habit,
  HabitCreateInput,
  HabitUpdateInput,
  HabitStats,
  HabitsOverview,
  HabitCompletion,
} from '../types/habit'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'https://phabit-backend-3567.fly.dev/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

export const getHabits = async (): Promise<Habit[]> => {
  // The list endpoint returns either a bare array (legacy) or a paginated
  // `{ habits, total, page, limit }` envelope. Normalise to an array.
  const response = await apiClient.get<Habit[] | { habits: Habit[] }>('/habits')
  const data = response.data
  return Array.isArray(data) ? data : data.habits
}

export const createHabit = async (data: HabitCreateInput): Promise<Habit> => {
  const response = await apiClient.post<Habit>('/habits', data)
  return response.data
}

export const updateHabit = async (id: string, data: HabitUpdateInput): Promise<Habit> => {
  const response = await apiClient.patch<Habit>(`/habits/${id}`, data)
  return response.data
}

export const deleteHabit = async (id: string): Promise<void> => {
  await apiClient.delete(`/habits/${id}`)
}

export const getOverview = async (): Promise<HabitsOverview> => {
  const response = await apiClient.get<HabitsOverview>('/habits/overview')
  return response.data
}

export const getHabitStats = async (id: string): Promise<HabitStats> => {
  const response = await apiClient.get<HabitStats>(`/habits/${id}/stats`)
  return response.data
}

export const completeHabit = async (id: string, note?: string): Promise<HabitCompletion> => {
  const response = await apiClient.post<HabitCompletion>(`/habits/${id}/complete`, { note })
  return response.data
}

