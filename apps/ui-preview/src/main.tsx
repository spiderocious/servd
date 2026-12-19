import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@ui-src/tokens/theme.css'
import './preview.css'
import { Gallery } from './app'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Gallery />
  </StrictMode>,
)
