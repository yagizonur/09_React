/**
 * KorumaliRota — Proje 10'daki sürümün gelişmiş hali
 *   • Kullanıcıyı props yerine useAuth() ile alır (Context)
 *   • Token kontrolü sürerken bekler
 *   • rol verilirse rolü de kontrol eder:  <KorumaliRota rol="admin" />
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
