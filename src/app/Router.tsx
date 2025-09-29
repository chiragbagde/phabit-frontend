import { createBrowserRouter } from 'react-router-dom'
import { HabitLayout } from '../layouts/HabitLayout'
import { HabitsPage } from '../pages/HabitsPage'
import { CalendarPage } from '../pages/CalendarPage'
import { SettingsPage } from '../pages/SettingsPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HabitLayout />,
    children: [
      { index: true, element: <HabitsPage /> },
      { path: 'calendar', element: <CalendarPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
])

