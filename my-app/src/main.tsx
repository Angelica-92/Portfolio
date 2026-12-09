import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/css/variables.css';
import './assets/css/base.css';
import './assets/css/typography.css';
import './assets/css/buttons.css';
import './assets/css/animations.css';
import App from './App.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
