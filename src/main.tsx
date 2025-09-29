import React from 'react'
import ReactDOM from 'react-dom/client'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LocalizationProvider } from '@mui/x-date-pickers'
import { AppProvider } from './providers/AppProvider'
import { PhabitApp } from './app/PhabitApp'
import { darkTheme } from './theme/darkTheme'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <AppProvider>
          <PhabitApp />
        </AppProvider>
      </LocalizationProvider>
    </ThemeProvider>
  </React.StrictMode>,
)

