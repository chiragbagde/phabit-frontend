import { Provider } from 'react-redux'
import { store } from '../store/store'
import { HabitsModal } from '../components/HabitsModal'
import { ToastProvider } from './ToastProvider'

type Props = {
  children: React.ReactNode
}

export const AppProvider = ({ children }: Props) => (
  <Provider store={store}>
    <ToastProvider>
      {children}
      <HabitsModal />
    </ToastProvider>
  </Provider>
)

