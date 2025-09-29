import { Box } from '@mui/material'
import { Outlet } from 'react-router-dom'
import { Sidebar } from '../components/Sidebar'

type Props = {
  children?: React.ReactNode
}

export const HabitLayout = ({ children }: Props) => {
  const content = children ?? <Outlet />

  return (
    <Box display="flex" width="100vw" height="100vh" bgcolor="background.default">
      <Sidebar />
      <Box component="main" flex={1} overflow="auto" padding={4}>
        {content}
      </Box>
    </Box>
  )
}

