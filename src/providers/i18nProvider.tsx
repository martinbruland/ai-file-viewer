import { I18nextProvider } from 'react-i18next'
import i18n from '../services/i18n'

export interface Interface { 
  children: React.ReactNode 
}

const I18NProvider = ({ children }: Interface) => {
  return (
    <I18nextProvider i18n={i18n}>
        {children}
    </I18nextProvider>
  )
}

export default I18NProvider