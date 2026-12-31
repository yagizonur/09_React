/**
 * Giris — kodla sayfa değiştirmek (useNavigate) ve kullanıcıyı geldiği yere geri göndermek
 *
 * GERÇEK HAYATTAN
 *   Burası danışma masası. Kaydını yaptırınca görevli elindeki nota bakar:
 *   not varsa "Panel odasına buyurun", yoksa "ana salona buyurun" der.
 *
 * KODDA
 *   <Link> kullanıcı tıklayınca çalışır. Burada ise iş bitince KOD yönlendirmeli → useNavigate.
 *
 *     Notu okumak      → konum.state?.geldigiYer
 *     Not yoksa        → "/" (anasayfa)
 *     Yönlendirmek     → navigate(hedef)
 *
 * Bu projede şifre kontrolü YOK; herhangi bir isim yeterli. Gerçek giriş Proje 13'te (JWT).
 */

import { useState } from "react";
import { useNavigate, useLocation } from "react-router";

function Giris({ onGiris }) {
    const [ad, setAd] = useState("");
    const navigate = useNavigate();
    const konum = useLocation();
    // ?.  → state null ise hata verme, undefined döndür
    // ??  → soldaki null veya undefined ise sağdakini ("/") kullan
    const hedef = konum.state?.geldigiYer ?? "/";

    function handleSubmit(e) {
        e.preventDefault();
        if (!ad.trim()) return;
        onGiris(ad.trim()); // App'teki setKullanici çalışır: artık giriş yapılmış sayılır
        navigate(hedef, { replace: true }); // replace: "Geri" butonu giriş sayfasına dönmesin
    }

    return (
        <>
            <h2>Giriş yap</h2>
            {konum.state?.geldigiYer && (
                <p className="hata">Bu sayfayı görmek için önce giriş yapmalısınız.</p>
            )}
            <form onSubmit={handleSubmit}>
                <input value={ad} onChange={(e) => setAd(e.target.value)} placeholder="Adınız" autoFocus />
                <button type="submit">Giriş</button>
            </form>
            <p className="soluk">Girişten sonra gidilecek adres: <code>{hedef}</code></p>
        </>
    );
}

export default Giris;
