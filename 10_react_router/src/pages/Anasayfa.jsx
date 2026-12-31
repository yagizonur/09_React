import { Link } from "react-router";

// Sayfalar da normal component'tir; React için bir farkları yok.
// Rotalarda kullanılanları pages/ klasörüne koymak sadece düzen içindir.
function Anasayfa() {
    return (
        <>
            <h2>Anasayfa</h2>
            <p>
                Yukarıdaki menüden sayfalar arasında gezin ve <strong>adres çubuğunu</strong> izleyin.
                Sayfa hiç yenilenmiyor; F12 → Network sekmesinde yeni bir HTML isteği gitmediğini görebilirsiniz.
            </p>
            <p>Denemeler:</p>
            <ul>
                <li><Link to="/urunler?kategori=telefon">Sadece telefonlar</Link> (sorgu parametresi)</li>
                <li><Link to="/urunler/3">3 numaralı ürün</Link> (dinamik rota)</li>
                <li><Link to="/panel">Panel</Link> (giriş yapmadan korumalı sayfa)</li>
                <li><Link to="/olmayan-bir-sayfa">Olmayan bir sayfa</Link> (404)</li>
            </ul>
        </>
    );
}

export default Anasayfa;
