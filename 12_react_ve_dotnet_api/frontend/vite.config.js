import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // PROXY (aracı). GERÇEK HAYATTAN: Yabancı numaraları arayamayan bir telefon düşünün. Santrali
    // ararsınız, santral sizin yerinize arar ve cevabı iletir.
    //
    // KODDA: React 5173, API 5000 portunda çalışıyor. Tarayıcı güvenlik nedeniyle bir adresten
    // açılan sayfanın başka bir adresten veri okumasını engeller (CORS hatası).
    // Bu yüzden React isteği kendi adresine atar, Vite de onu API'ye iletir:
    //   tarayıcı → localhost:5173/api/urunler → (Vite) → localhost:5000/api/urunler
    // Bu ayar sadece geliştirme sırasında (npm run dev) geçerlidir. 
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
})
