import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Carga from './Carga.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Carga />
  </StrictMode>,
)