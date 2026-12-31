// GİRİŞ NOKTASI: uygulama buradan başlar (C#'taki Program.cs gibi).
// index.html'deki boş <div id="root"> bulunur ve App component'i onun içine çizilir.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
