import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // "/api" ile başlayan istekler AuthApi'ye (5001) iletilir. CORS ayarı gerekmez (Proje 12).
    proxy: {
      '/api': 'http://localhost:5001',
    },
  },
})
