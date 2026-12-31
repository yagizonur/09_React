/**
 * PROJE 13 — Axios Interceptor ve JWT ile Giriş
 *
 * ═══════════════════════════════════════════════════════════════════
 *  GERÇEK HAYATTAN: İŞ MERKEZİNDE ZİYARETÇİ KARTI
 * ═══════════════════════════════════════════════════════════════════
 *  Danışmada kimliğinizi bir kez gösterir, kart alırsınız. Sonra her kapıda kartı okutursunuz.
 *
 *    Kimlik göstermek             → kullanıcı adı + şifre
 *    Ziyaretçi kartı              → token (JWT)
 *    Kartı cebinizde taşımak      → localStorage
 *    Kartı kapıya okutmak         → Authorization: Bearer <token>
 *    "Kartınız geçersiz"          → 401
 *    "Bu kata yetkiniz yok"       → 403
 *    Kartı geri vermek            → çıkış yapmak
 *
 *  Proje 10'daki giriş sahteydi: isim yazmak yetiyordu. Proje 12'deki API ise herkese açıktı,
 *  isteyen ürün silebiliyordu. Şimdi kimliği ve yetkiyi SUNUCU kontrol ediyor.
 *
 * ═══════════════════════════════════════════════════════════════════
 *  KODDA: REACT TARAFINDAKİ 3 PARÇA
 * ═══════════════════════════════════════════════════════════════════
 *  (Önce backend/Program.cs'in başını okuyun: JWT nedir, nasıl gidip gelir?)
 *
 *  1) api/istemci.js — kartı her kapıda sizin yerinize okutan yardımcı
 *       Her isteğe token'ı kendisi ekler; 401 gelirse oturumu kapatır.
 *  2) context/AuthContext.jsx — "içerideki kişi kim?" bilgisi (Context, Proje 11)
 *       Sayfa yenilenince cebinizdeki kartın hâlâ geçerli olup olmadığını sunucuya sorar.
 *  3) components/KorumaliRota.jsx — sayfaların kapısı (Proje 10) + rol kontrolü
 *       <KorumaliRota rol="admin"> → admin değilse /yetkisiz sayfasına
 *
 * DENEYLER
 *   • "ayse / Ayse123." ile girin, adres çubuğuna elle /admin yazın → sayfa yenilenir, /yetkisiz açılır
 *   • F12 → Network → bir isteğe tıklayın → Request Headers'ta Authorization satırını görün
 *   • F12 → Application → Local Storage → token'ı kopyalayıp https://jwt.io'ya yapıştırın
 *   • Token'ın ortasından bir harf değiştirip sayfayı yenileyin → API 401 verir → otomatik çıkış
 *
 * GÜVENLİK NOTU
 *   Kartınızı masada bırakırsanız başkası alıp kullanabilir. localStorage'daki token'ı da sayfada
 *   çalışan her JavaScript okuyabilir; biri sayfaya kötü niyetli kod sokarsa (XSS) token'ı çalabilir.
 *   Ders için basit olduğu için kullanıyoruz; kritik sistemlerde HttpOnly çerez tercih edilir.
 *   React'teki rol kontrolü sadece EKRAN içindir; asıl koruma API'deki [Authorize]'dır.
 */

import { Routes, Route } from "react-router";
import Layout from "./components/Layout.jsx";
import KorumaliRota from "./components/KorumaliRota.jsx";
import Anasayfa from "./pages/Anasayfa.jsx";
import Giris from "./pages/Giris.jsx";
import Notlar from "./pages/Notlar.jsx";
import AdminRaporu from "./pages/AdminRaporu.jsx";
import Yetkisiz from "./pages/Yetkisiz.jsx";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Anasayfa />} />
        <Route path="giris" element={<Giris />} />
        <Route path="yetkisiz" element={<Yetkisiz />} />

        {/* Giriş yapmış herkes görebilir (rol verilmedi) */}
        <Route element={<KorumaliRota />}>
          <Route path="notlar" element={<Notlar />} />
        </Route>

        {/* Sadece rolü "admin" olanlar görebilir */}
        <Route element={<KorumaliRota rol="admin" />}>
          <Route path="admin" element={<AdminRaporu />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
