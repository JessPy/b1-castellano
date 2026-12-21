import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from '@/app/App'
import './index.css'

// Versões antigas guardavam uma chave da API neste navegador; ela não é mais usada.
try {
  localStorage.removeItem('mi-espanol-b1:anthropic-api-key')
} catch {
  // Sem acesso ao localStorage não há nada para apagar.
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
