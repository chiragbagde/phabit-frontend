import { Box, List, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material'
import { EmailOutlined, WbSunnyOutlined, WbTwilightOutlined, NightsStayOutlined, EventOutlined, SettingsOutlined } from '@mui/icons-material'
import { NavLink, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Habits', icon: EmailOutlined },
  { to: '/calendar', label: 'Calendar', icon: EventOutlined },
  { to: '/settings', label: 'Settings', icon: SettingsOutlined },
]

export const Sidebar = () => {
  const location = useLocation()

  return (
    <Box width={280} bgcolor="background.paper" borderRight={1} borderColor="divider" display="flex" flexDirection="column">
      <Box padding={3} borderBottom={1} borderColor="divider">
        <Typography variant="h5">phabit</Typography>
      </Box>
      <List>
        {links.map(({ to, label, icon: Icon }) => (
          <ListItemButton key={to} component={NavLink} to={to} selected={location.pathname === to}>
            <ListItemIcon>
              <Icon />
            </ListItemIcon>
            <ListItemText primary={label} />
          </ListItemButton>
        ))}
      </List>
      <Box paddingX={3} paddingY={2} borderTop={1} borderColor="divider" mt="auto">
        <Typography variant="subtitle2" color="text.secondary">Time of Day</Typography>
        <Box display="flex" flexDirection="column" gap={1} marginTop={2}>
          <Box display="flex" alignItems="center" gap={1}>
            <WbSunnyOutlined fontSize="small" />
            <Typography variant="body2">Morning</Typography>
          </Box>
          <Box display="flex" alignItems="center" gap={1}>
            <WbTwilightOutlined fontSize="small" />
            <Typography variant="body2">Afternoon</Typography>
          </Box>
          <Box display="flex" alignItems="center" gap={1}>
            <NightsStayOutlined fontSize="small" />
            <Typography variant="body2">Evening</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

