/**
 * PROJE 13 — Axios Interceptor ve JWT ile Giriş
 *
 * ═══════════════════════════════════════════════════════════════════
 *  PROBLEM: "BEN KİMİM?" BİLGİSİNİ API'YE NASIL KANITLARIM?
 * ═══════════════════════════════════════════════════════════════════
 *  Proje 10'daki giriş sahteydi: sadece bir isim yazıyorduk ve sayfa yenilenince kayboluyordu.
 *  Proje 12'deki API ise herkese açıktı: kim istek atarsa ürün silebiliyordu.
 *
 *  İstediğimiz:
 *    • Kullanıcı adı + şifre SUNUCUDA kontrol edilsin.
 *    • Sunucu bazı adresleri sadece giriş yapanlara, bazılarını sadece adminlere açsın.
 *    • Sayfa yenilense de oturum devam etsin.
 *
 * ═══════════════════════════════════════════════════════════════════
 *  ÇÖZÜM: JWT + Axios Interceptor + AuthContext
 * ═══════════════════════════════════════════════════════════════════
 *  backend/Program.cs'teki akış şemasını okuyun. React tarafında 3 parça var:
 *
 *  1) api/istemci.js — Axios Interceptor
 *       İSTEK interceptor'u: her isteğe otomatik "Authorization: Bearer <token>" ekler.
 *       CEVAP interceptor'u: 401 gelirse (token süresi doldu) kullanıcıyı otomatik çıkış yaptırır.
 *       → Component'lerin hiçbiri token ile uğraşmaz.
 *
 *  2) context/AuthContext.jsx — Global kullanıcı bilgisi (Proje 11)
 *       giris(), cikis(), kullanici, yukleniyor
 *       Sayfa açılınca localStorage'da token varsa /api/auth/ben ile hâlâ geçerli mi diye sorar.
 *
 *  3) components/KorumaliRota.jsx — Rota koruması (Proje 10) + ROL kontrolü
 *       <KorumaliRota rol="admin"> → admin değilse /yetkisiz sayfasına
 *
 * DENEYLER
 *   • "ayse / Ayse123." ile girin → Admin raporu menüsüne tıklayın → /yetkisiz
 *   • F12 → Network → bir isteğe tıklayın → Request Headers'ta Authorization satırını görün
 *   • F12 → Application → Local Storage → token'ı kopyalayıp https://jwt.io'ya yapıştırın
 *   • Token'ın bir harfini değiştirin ve sayfayı yenileyin → API 401 verir → otomatik çıkış
 *
 * GÜVENLİK NOTU
 *   localStorage'daki token'ı sayfadaki her JavaScript okuyabilir (XSS riski). Ders için basit
 *   olduğu için kullanıyoruz. Bankacılık gibi kritik sistemlerde HttpOnly çerez tercih edilir.
 *   React'teki rol kontrolü sadece ARAYÜZ içindir; asıl koruma API'deki [Authorize]'dır.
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

        {/* Giriş yapmış herkes */}
        <Route element={<KorumaliRota />}>
          <Route path="notlar" element={<Notlar />} />
        </Route>

        {/* Sadece admin rolü */}
        <Route element={<KorumaliRota rol="admin" />}>
          <Route path="admin" element={<AdminRaporu />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
