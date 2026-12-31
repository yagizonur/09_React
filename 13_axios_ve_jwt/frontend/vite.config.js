import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // PROXY: "/api" ile başlayan istekleri Vite, AuthApi'ye (5001 portu) iletir.
    // Tarayıcı tek bir adresle konuştuğu için CORS hatası çıkmaz (ayrıntısı Proje 12'de).
    proxy: {
      '/api': 'http://localhost:5001',
    },
  },
})
