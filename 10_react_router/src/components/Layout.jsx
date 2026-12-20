/**
 * Layout — tüm sayfaların ortak çerçevesi (MVC'deki _Layout.cshtml)
 *
 * <NavLink> bulunduğumuz sayfanın bağlantısına otomatik "active" sınıfı ekler.
 * index.css'teki ".menu a.active" kuralı onu renklendirir.
 *
 * <Outlet /> → App.jsx'te bu Layout'un İÇİNE yazılmış rotalardan hangisi eşleştiyse o buraya çizilir.
 *              (MVC'deki @RenderBody())
 *
 * NEDEN <a href> DEĞİL DE <Link to>?
 *   <a href="/urunler"> → tarayıcı sayfayı sunucudan BAŞTAN ister, tüm state'ler sıfırlanır.
 *   <Link to="/urunler"> → sadece adres çubuğu değişir, React ilgili component'i çizer. Anında.
 */

import { NavLink, Outlet, Link } from "react-router";

function Layout({ kullanici, onCikis }) {
    return (
        <div className="sayfa">
            <header className="sayfa-basligi">
                <small>Proje 10</small>
                <h1>React Router</h1>
                <p>Adres çubuğunu kullanmak: sayfalar, dinamik rotalar ve korumalı sayfalar.</p>
            </header>

            <nav className="menu">
                {/* end: sadece tam olarak "/" adresindeyken aktif olsun ("/urunler"de değil) */}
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
