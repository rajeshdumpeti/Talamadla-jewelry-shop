import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { I18nProvider } from './i18n'
import { EnquiryProvider } from './state/enquiryList'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <EnquiryProvider>
        <App />
      </EnquiryProvider>
    </I18nProvider>
  </StrictMode>,
)
