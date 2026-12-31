/**
 * Layout — tüm sayfaların ortak çerçevesi (MVC'deki _Layout.cshtml)
 *
 * GERÇEK HAYATTAN
 *   Binanın koridoru: yön tabelaları her yerde aynıdır, sadece girdiğin oda değişir.
 *     Yön tabelaları        → menü (<NavLink>)
 *     "Şu an buradasınız"   → aktif sayfanın bağlantısı renkli görünür
 *     Açtığın oda           → <Outlet />
 *
 * KODDA
 *   <Outlet />  "o anki sayfa buraya gelecek" demektir. Adres /urunler ise Urunler,
 *               /hakkinda ise Hakkinda çizilir. Eşleşmeler App.jsx'te yazılıdır.
 *   <NavLink>   bulunduğumuz sayfanın bağlantısına kendiliğinden "active" sınıfını ekler.
 *
 * NEDEN <a href> DEĞİL?
 *   <a href="/urunler">   → sokağa çıkıp yeniden girmek: sayfa baştan yüklenir, state'ler sıfırlanır
 *   <Link to="/urunler">  → koridordan yan odaya geçmek: hızlıdır, state'ler durur
 */

import { NavLink, Outlet, Link } from "react-router";

// Dersin görünümü: SayfaNotu, açılan sayfada ne olduğunu anlatan kutu
import SayfaNotu from "../ders/SayfaNotu.jsx";
import "../ders/ders.css";

function Layout({ kullanici, onCikis }) {
    return (
        <div className="sayfa ders">
            <header className="sayfa-basligi">
                <small>Proje 10</small>
                <h1>React Router</h1>
                <p>Adres çubuğunu kullanmak: sayfalar, dinamik rotalar ve korumalı sayfalar.</p>
            </header>

            <nav className="menu">
                {/* end: adres tam olarak "/" ise aktif say. NavLink normalde alt adreslerde de aktif olur
                    (/urunler/3'teyken "Ürünler" gibi). "end" bu davranışı kapatır. */}
                <NavLink to="/" end>Anasayfa</NavLink>
                <NavLink to="/urunler">Ürünler</NavLink>
                <NavLink to="/hakkinda">Hakkında</NavLink>
                <NavLink to="/panel">Panel 🔒</NavLink>
                <span className="bosluk" />
                {kullanici ? (
                    <>
                        <span className="soluk">Merhaba, {kullanici}</span>
                        <button onClick={onCikis}>Çıkış</button>
                    </>
                ) : (
                    <Link to="/giris">Giriş yap</Link>
                )}
            </nav>

            <SayfaNotu />

            <main className="ornek icerik">
                <div>
                    <Outlet />
                </div>
            </main>

            <p className="sonraki">Sonraki proje: 11_context_ve_usereducer</p>
        </div>
    );
}

export default Layout;
