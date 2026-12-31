/**
 * KorumaliRota — Proje 10'daki sürümün gelişmiş hali
 *
 * KAPIDAKİ GÖREVLİ SIRAYLA SORAR                   KODDA
 *   1) Kart hâlâ kontrol ediliyor mu? Bekle.       yukleniyor → "Oturum kontrol ediliyor..."
 *   2) Kartın yok mu? Danışmaya git.               !kullanici → /giris
 *   3) Kartın bu kata yetmiyor mu? Giremezsin.     rol uymuyor → /yetkisiz
 *   4) Hepsi tamam. Buyur geç.                     <Outlet />
 *
 * İlk uyan satırda fonksiyon biter, alttakilere bakılmaz.
 *
 * Kullanıcıyı artık props'tan değil useAuth() ile alıyor (Context, Proje 11).
 * Rol isteğe bağlıdır:  <KorumaliRota />  veya  <KorumaliRota rol="admin" />
 */

import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

function KorumaliRota({ rol }) {
    const { kullanici, yukleniyor } = useAuth();
    const konum = useLocation();

    if (yukleniyor) return <p className="yukleniyor">Oturum kontrol ediliyor...</p>;
    if (!kullanici) return <Navigate to="/giris" replace state={{ geldigiYer: konum.pathname }} />;
    if (rol && kullanici.rol !== rol) return <Navigate to="/yetkisiz" replace />;

    return <Outlet />;
}

export default KorumaliRota;
