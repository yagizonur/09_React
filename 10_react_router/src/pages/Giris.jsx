/**
 * Giris — useNavigate ile kodla yönlendirme ve "geldiği yere geri gönderme"
 *
 * KorumaliRota bizi buraya gönderirken state={{ geldigiYer: "/panel" }} eklemişti.
 * useLocation().state ile bu notu okuruz. Not yoksa (kullanıcı menüden geldiyse) anasayfaya göndeririz.
 *
 * Bu projede şifre kontrolü YOK; herhangi bir isim yeterli. Gerçek giriş Proje 13'te (JWT).
 */

import { useState } from "react";
import { useNavigate, useLocation } from "react-router";

function Giris({ onGiris }) {
    const [ad, setAd] = useState("");
    const navigate = useNavigate();
    const konum = useLocation();
    const hedef = konum.state?.geldigiYer ?? "/";

    function handleSubmit(e) {
        e.preventDefault();
        if (!ad.trim()) return;
        onGiris(ad.trim());
        navigate(hedef, { replace: true });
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
