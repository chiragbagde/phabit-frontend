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

export type HabitStats = {
  habitId: string
  totalCompletions: number
  activeDays: number
  currentStreak: number
  longestStreak: number
  lastCompletedAt: string | null
}

export type HabitsOverview = {
  totalHabits: number
  totalCompletions: number
  completionsLast7Days: number
  habitsCompletedToday: number
}

export type HabitCompletion = {
  id: string
  habitId: string
  completedAt: string
  note?: string | null
}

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

