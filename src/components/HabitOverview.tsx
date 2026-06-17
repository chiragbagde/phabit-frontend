import { Box, Card, CardContent, Skeleton, Typography } from '@mui/material'
import { useOverviewQuery } from '../features/habits/api'

type StatTileProps = {
  label: string
  value: number | string
}

const StatTile = ({ label, value }: StatTileProps) => (
  <Card variant="outlined" sx={{ flex: '1 1 160px', minWidth: 160 }}>
    <CardContent>
      <Typography variant="h4">{value}</Typography>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
    </CardContent>
  </Card>
)

export const HabitOverview = () => {
  const { data, isLoading, isError } = useOverviewQuery()

  if (isError) {
    // The overview is supplementary; if it fails, stay silent rather than
    // blocking the habits list below it.
    return null
  }

  if (isLoading || !data) {
    return (
      <Box display="flex" gap={2} flexWrap="wrap">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} variant="rounded" height={96} sx={{ flex: '1 1 160px', minWidth: 160 }} />
        ))}
      </Box>
    )
  }

  return (
    <Box display="flex" gap={2} flexWrap="wrap">
      <StatTile label="Habits" value={data.totalHabits} />
      <StatTile label="Completed today" value={data.habitsCompletedToday} />
      <StatTile label="Last 7 days" value={data.completionsLast7Days} />
      <StatTile label="Total completions" value={data.totalCompletions} />
    </Box>
  )
}
