/**
 * PROJE 10 — React Router (sayfalar arası geçiş)
 *
 * ═══════════════════════════════════════════════════════════════════
 *  PROBLEM: TEK SAYFA, TEK ADRES
 * ═══════════════════════════════════════════════════════════════════
 *  Şimdiye kadarki tüm projelerimiz tek bir sayfaydı: http://localhost:5173
 *  Gerçek bir sitede ise adresler vardır: /urunler, /urunler/5, /giris ...
 *    • Kullanıcı bir ürünün adresini kopyalayıp arkadaşına gönderebilmeli.
 *    • Tarayıcının Geri / İleri butonları çalışmalı.
 *    • Sayfa değişince tüm site baştan yüklenmemeli (hızlı olmalı).
 *
 *  MVC'de her adres sunucuya gidip yeni bir HTML sayfası getiriyordu (ShopController → List.cshtml).
 *  React'te ise sayfa BİR KEZ yüklenir; adres değişince React sadece ilgili component'i değiştirir.
 *  Buna SPA (Single Page Application — Tek Sayfa Uygulaması) denir.
 *
 * ═══════════════════════════════════════════════════════════════════
 *  ÇÖZÜM: react-router
 * ═══════════════════════════════════════════════════════════════════
 *  Kurulum:  npm install react-router
 *
 *    <BrowserRouter>               → main.jsx'te, en dışta (adres çubuğunu dinler)
 *    <Routes> + <Route>            → "Bu adreste bu component'i göster" tablosu
 *    <Link to="/urunler">          → <a href> yerine. Sayfayı YENİLEMEDEN geçiş yapar.
 *    <NavLink>                     → Link + aktif sayfadaysa "active" sınıfı alır (menüler için)
 *    <Outlet />                    → Ortak düzende (Layout) alt sayfanın çizileceği yer
 *    useParams()                   → /urunler/:id adresindeki id'yi okur
 *    useSearchParams()             → ?kategori=telefon gibi sorgu parametrelerini okur/yazar
 *    useNavigate()                 → Kodla sayfa değiştirir (ör. giriş başarılı → panele git)
 *    <Navigate to="..." />         → Çizildiği anda yönlendirir (korumalı sayfalar için)
 *
 * MVC BENZETMESİ
 *   <Route path="/urunler/:id">     ≈ app.MapControllerRoute(pattern: "products/detail/{id?}")
 *   useParams()                     ≈ action metodunun "int id" parametresi
 *   useSearchParams()               ≈ [FromQuery] string kategori
 *   Layout + <Outlet />             ≈ _Layout.cshtml + @RenderBody()
 *   KorumaliRota                    ≈ [Authorize] attribute'u
 *   path="*"                        ≈ 404 sayfası
 *
 * NOT: "Giriş yapıldı mı?" bilgisini burada App'te tutup props ile aşağı veriyoruz.
 *      Uygulama büyüyünce bu bilgi 5-6 kat aşağıya taşınmak zorunda kalır (prop drilling).
 *      Proje 11'de bunu Context ile çözeceğiz.
 */

import { useState } from "react";
import { Routes, Route } from "react-router";
import Layout from "./components/Layout.jsx";
import KorumaliRota from "./components/KorumaliRota.jsx";
import Anasayfa from "./pages/Anasayfa.jsx";
import Urunler from "./pages/Urunler.jsx";
import UrunDetay from "./pages/UrunDetay.jsx";
import Hakkinda from "./pages/Hakkinda.jsx";
import Giris from "./pages/Giris.jsx";
import Panel from "./pages/Panel.jsx";
import SayfaBulunamadi from "./pages/SayfaBulunamadi.jsx";

function App() {
  const [kullanici, setKullanici] = useState(null); // null → giriş yapılmamış

  return (
    <Routes>
      {/* Layout tüm sayfaları sarar: menü ve başlık her sayfada aynı, ortadaki <Outlet /> değişir. */}
      <Route element={<Layout kullanici={kullanici} onCikis={() => setKullanici(null)} />}>
        {/* index → üst rotanın tam adresi ("/") */}
        <Route index element={<Anasayfa />} />
        <Route path="urunler" element={<Urunler />} />
        {/* :id → adresin bu kısmı değişkendir. /urunler/3 → id = "3" */}
        <Route path="urunler/:id" element={<UrunDetay />} />
        <Route path="hakkinda" element={<Hakkinda />} />
        <Route path="giris" element={<Giris onGiris={setKullanici} />} />

        {/* Korumalı rota: giriş yapılmadıysa /giris'e yönlendirir */}
        <Route element={<KorumaliRota kullanici={kullanici} />}>
          <Route path="panel" element={<Panel kullanici={kullanici} />} />
        </Route>

        {/* Hiçbir rota eşleşmezse (yanlış adres) */}
        <Route path="*" element={<SayfaBulunamadi />} />
      </Route>
    </Routes>
  );
}

export default App;
