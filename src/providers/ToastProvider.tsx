import { createContext, useContext, useMemo, useState } from 'react'
import { Snackbar, Alert } from '@mui/material'

type ToastSeverity = 'success' | 'error' | 'info'

type ToastState = {
  open: boolean
  message: string
  severity: ToastSeverity
}

type ToastContextValue = {
  showToast: (message: string, severity?: ToastSeverity) => void
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined)

type Props = {
  children: React.ReactNode
}

export const ToastProvider = ({ children }: Props) => {
  const [toast, setToast] = useState<ToastState | null>(null)

  const showToast = (message: string, severity: ToastSeverity = 'info') => {
    setToast({ open: true, message, severity })
  }

  const handleClose = () => {
    setToast((current) => (current ? { ...current, open: false } : null))
  }

  const value = useMemo<ToastContextValue>(() => ({ showToast }), [])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Snackbar
        open={Boolean(toast?.open)}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={toast?.severity ?? 'info'} variant="filled" onClose={handleClose}>
          {toast?.message}
        </Alert>
      </Snackbar>
    </ToastContext.Provider>
  )
}

export const useToastContext = () => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToastContext must be used within ToastProvider')
  }
  return context
}

