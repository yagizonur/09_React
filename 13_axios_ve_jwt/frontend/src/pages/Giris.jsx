import { useState } from "react";
import { useNavigate, useLocation, Navigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

function Giris() {
    const { giris, kullanici } = useAuth();
    const navigate = useNavigate();
    const konum = useLocation();
    const [form, setForm] = useState({ kullaniciAdi: "", sifre: "" });
    const [hata, setHata] = useState(null);
    const [gonderiliyor, setGonderiliyor] = useState(false);

    // Zaten giriş yapmışsa giriş sayfasını gösterme
    if (kullanici) return <Navigate to="/" replace />;

    // İki input için tek fonksiyon: hangi alanın değişeceği input'un name'inden anlaşılır (Proje 12).
    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setHata(null);
        setGonderiliyor(true);
        try {
            await giris(form.kullaniciAdi, form.sifre);
            // Kullanıcı korumalı bir sayfadan geldiyse oraya, yoksa anasayfaya (Proje 10)
            navigate(konum.state?.geldigiYer ?? "/", { replace: true });
        } catch (err) {
            setHata(err.message); // interceptor'un hazırladığı mesaj: "Kullanıcı adı veya şifre hatalı."
        } finally {
            setGonderiliyor(false);
        }
    }

    return (
        <>
            <h2>Giriş yap</h2>
            {konum.state?.mesaj && <p className="hata">{konum.state.mesaj}</p>}
            <form onSubmit={handleSubmit}>
                <input name="kullaniciAdi" value={form.kullaniciAdi} onChange={handleChange} placeholder="Kullanıcı adı" autoFocus />
                <input name="sifre" type="password" value={form.sifre} onChange={handleChange} placeholder="Şifre" />
                <button type="submit" disabled={gonderiliyor}>{gonderiliyor ? "Giriş yapılıyor..." : "Giriş"}</button>
            </form>
            {hata && <p className="hata">{hata}</p>}
        </>
    );
}

export default Giris;
