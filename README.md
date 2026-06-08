# Phabit Frontend

A habit tracking web app built with React, TypeScript, and Material UI. Pairs with [phabit-backend](https://github.com/chiragbagde/phabit-backend).

## Features

- Create, edit, and delete habits with frequency (daily/weekly/monthly), time of day, and reminder time
- Paginated habit list with real-time updates via RTK Query cache invalidation
- Mark habits as complete with optional notes
- View completion history per habit
- Toast notifications for all mutations
- Dark theme via MUI

## Tech stack

- React 19, TypeScript, Vite
- Redux Toolkit + RTK Query (with `fakeBaseQuery` + axios)
- Material UI v6
- Day.js for date handling

## Getting started

```bash
npm install
cp .env.example .env.local   # set VITE_API_URL
npm run dev
```

**Environment variables**

| Variable | Description | Default |
|---|---|---|
| `VITE_API_URL` | Phabit backend base URL | `https://phabit-backend-3567.fly.dev/api` |

## Project structure

```
src/
  components/     # HabitCard, HabitList, HabitToolbar, HabitsModal
  features/       # RTK Query API slice
  pages/          # HabitsPage, CalendarPage, SettingsPage
  services/       # axios client (apis.service.ts)
  types/          # Habit, HabitCreateInput, HabitUpdateInput
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Type-check and build |
| `npm run preview` | Preview production build |
