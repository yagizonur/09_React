import { NavLink, Outlet, Link } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

// Dersin görünümü: SayfaNotu, açılan sayfada ne olduğunu anlatan kutu
import SayfaNotu from "../ders/SayfaNotu.jsx";
import "../ders/ders.css";

function Layout() {
    const { kullanici, adminMi, cikis } = useAuth();

    return (
        <div className="sayfa ders">
            <header className="sayfa-basligi">
                <small>Proje 13</small>
                <h1>Axios ve JWT ile Giriş</h1>
                <p>Token tabanlı kimlik doğrulama: .NET API token üretir, React her istekte geri gönderir.</p>
            </header>

            <nav className="menu">
                <NavLink to="/" end>Anasayfa</NavLink>
                <NavLink to="/notlar">Notlarım 🔒</NavLink>
                {/* Admin bağlantısı sadece adminlere görünür. Bu yalnızca menüyü sadeleştirir, koruma değildir:
                    biri adresi elle yazsa bile raporu vermeyecek olan API'dir. */}
                {adminMi && <NavLink to="/admin">Admin raporu 👑</NavLink>}
                <span className="bosluk" />
                {kullanici ? (
                    <>
                        <span className="soluk">{kullanici.adSoyad} <span className="rozet">{kullanici.rol}</span></span>
                        <button onClick={cikis}>Çıkış</button>
                    </>
                ) : (
                    <Link to="/giris">Giriş yap</Link>
                )}
            </nav>

            <SayfaNotu />

            <main className="ornek icerik">
                <div><Outlet /></div>
            </main>

            <p className="sonraki">Sonraki proje: 09_ETicaret_Proje (React + .NET Web API)</p>
        </div>
    );
}

export default Layout;
