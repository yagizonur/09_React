// GİRİŞ NOKTASI: uygulama buradan başlar (C#'taki Program.cs gibi). Her projede hemen hemen aynıdır.
// Akış: index.html -> main.jsx -> App.jsx -> diğer component'ler
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// index.html'deki boş <div id="root"> bulunur ve App component'i onun içine çizilir.
// StrictMode: hataları erken yakalamak için geliştirme sırasında component'leri iki kez çalıştırır.
// Bu yüzden console.log mesajlarını iki kez görebilirsin; yayınlanan sürümde bu olmaz.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
