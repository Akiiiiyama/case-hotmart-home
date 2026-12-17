import '@fontsource-variable/inter/opsz.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

// Dentro da apresentação (?embed), o protótipo mostra só o aparelho.
const params = new URLSearchParams(location.search)
if (params.has('embed')) document.documentElement.classList.add('embed')
// Na capa da apresentação (?demo), a home se navega sozinha.
if (params.has('demo')) import('./demo').then((m) => m.runDemo())
// No final da apresentação, o mouse vira um dedo no aparelho.
else if (params.has('embed')) import('./touch').then((m) => m.enableTouchMode())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
