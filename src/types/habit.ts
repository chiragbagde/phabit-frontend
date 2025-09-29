import { Dayjs } from 'dayjs'

export type TimeOfDay = 'morning' | 'afternoon' | 'evening'

export type Habit = {
  id: string
  title: string
  description?: string
  category?: string
  targetCount: number
  frequency: 'daily' | 'weekly' | 'monthly'
  timeOfDay: TimeOfDay
  reminderAt: string
  startDate: string
  endDate?: string
  createdAt: string
  updatedAt: string
}

export type HabitCreateInput = {
  title: string
  description?: string
  category?: string
  targetCount: number
  frequency: 'daily' | 'weekly' | 'monthly'
  timeOfDay: TimeOfDay
  reminderAt: string
  startDate: string
  endDate?: string
}

export type HabitUpdateInput = Partial<HabitCreateInput>

export type HabitFormState = {
  title: string
  description?: string
  category?: string
  targetCount: number
  frequency: 'daily' | 'weekly' | 'monthly'
  timeOfDay: TimeOfDay
  reminderAt: string | Dayjs
  startDate: string | Dayjs
  endDate: string | Dayjs | null
}

