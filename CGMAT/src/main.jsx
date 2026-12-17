import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import CGMATTool from './CGMAT_Tool.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CGMATTool />
  </StrictMode>,
)