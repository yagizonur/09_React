/**
 * PROJE 10 — React Router (sayfalar arası geçiş)
 *
 * ═══════════════════════════════════════════════════════════════════
 *  GERÇEK HAYATTAN: BÜYÜK BİR BİNA
 * ═══════════════════════════════════════════════════════════════════
 *  Binaya bir kez girersin, sonra odadan odaya geçersin. Her oda değiştirişinde sokağa çıkıp
 *  kapıdan yeniden girmezsin.
 *
 *    Bina                       → site
 *    Oda numarası               → adres (/urunler, /hakkinda)
 *    Girişteki kat planı        → <Routes>: hangi numarada hangi oda var?
 *    Odalar                     → sayfalar (pages/ klasörü)
 *    Koridor                    → Layout: her odada aynı kalan menü ve başlık
 *    Odaya yürümek              → <Link>
 *    Sokağa çıkıp yeniden girmek → <a href>: bütün sayfa baştan yüklenir
 *
 *  MVC'de her tıklama sunucudan yeni bir HTML sayfası getirir. React'te HTML BİR KEZ yüklenir,
 *  adres değişince ekrandaki component değişir. Buna SPA (Tek Sayfa Uygulaması) denir.
 *
 * ═══════════════════════════════════════════════════════════════════
 *  KODDA (kurulum: npm install react-router)
 * ═══════════════════════════════════════════════════════════════════
 *  Aşağıdaki liste özet içindir; her birini kullanıldığı dosyada ayrıntılı göreceksiniz.
 *
 *    <BrowserRouter>         → en dışta, adres çubuğunu takip eder           (main.jsx)
 *    <Routes> + <Route>      → "bu adreste bu component" tablosu             (bu dosya)
 *    <Link>, <NavLink>       → sayfayı yenilemeden geçiş                     (Layout.jsx)
 *    <Outlet />              → Layout'ta o anki sayfanın yerleşeceği boşluk  (Layout.jsx)
 *    useParams()             → /urunler/:id adresindeki id                   (UrunDetay.jsx)
 *    useSearchParams()       → adresteki ?kategori=telefon                   (Urunler.jsx)
 *    useNavigate()           → tıklama olmadan, kodla sayfa değiştirmek      (Giris.jsx)
 *    <Navigate to="..." />   → çizildiği anda yönlendirir                    (KorumaliRota.jsx)
 *
 * MVC BENZETMESİ
 *   <Route path="urunler/:id"> ≈ MapControllerRoute · useParams ≈ action'ın "int id" parametresi
 *   Layout + <Outlet /> ≈ _Layout.cshtml + @RenderBody() · KorumaliRota ≈ [Authorize]
 *
 * NOT: "Giriş yapıldı mı?" bilgisini burada App'te tutup props ile aşağı veriyoruz.
 *      Uygulama büyüyünce bu bilgiyi 5-6 kat taşımak gerekir. Proje 11'de Context ile çözeceğiz.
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
      {/* path'i olmayan rota: adresle ilgilenmez, içindeki sayfaları Layout ile sarar.
          Menü ve başlık her sayfada aynı kalır, sadece Layout'taki <Outlet /> yerine gelen sayfa değişir. */}
      <Route element={<Layout kullanici={kullanici} onCikis={() => setKullanici(null)} />}>
        {/* index → sitenin ana adresi ("/") açılınca gösterilecek sayfa */}
        <Route index element={<Anasayfa />} />
        <Route path="urunler" element={<Urunler />} />
        {/* Baştaki iki nokta "bu kısım değişken" demektir. /urunler/3 → id = "3", /urunler/5 → id = "5" */}
        <Route path="urunler/:id" element={<UrunDetay />} />
        <Route path="hakkinda" element={<Hakkinda />} />
        <Route path="giris" element={<Giris onGiris={setKullanici} />} />

        {/* Korumalı rota: bunun içindeki sayfalar giriş ister. Giriş yapılmadıysa /giris'e yönlendirir */}
        <Route element={<KorumaliRota kullanici={kullanici} />}>
          <Route path="panel" element={<Panel kullanici={kullanici} />} />
        </Route>

        {/* * = "geri kalan her şey". Yukarıdakilerin hiçbiri eşleşmezse 404 sayfası gösterilir */}
        <Route path="*" element={<SayfaBulunamadi />} />
      </Route>
    </Routes>
  );
}

export default App;
