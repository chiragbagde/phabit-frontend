import axios from 'axios'
import type { Habit, HabitCreateInput, HabitUpdateInput } from '../types/habit'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'https://phabit-backend-3567.fly.dev/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

export const getHabits = async (): Promise<Habit[]> => {
  const response = await apiClient.get<Habit[]>('/habits')
  return response.data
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

