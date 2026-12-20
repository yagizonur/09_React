/**
 * AuthContext — "Giriş yapan kullanıcı kim?" bilgisini tüm uygulamaya yayınlar.
 *
 * SAYFA AÇILINCA
 *   localStorage'da token var mı?
 *     yoksa → kullanici = null (misafir)
 *     varsa → GET /api/auth/ben ile sor. Geçerliyse kullanıcı bilgisi gelir, değilse token silinir.
 *   Bu kontrol bitene kadar "yukleniyor = true". KorumaliRota bu sürede karar vermez
 *   (yoksa sayfa yenilenince bir an /giris'e atıp geri dönerdi).
 */

import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { api, tokenOku, tokenYaz, tokenSil, yetkisizOlayiniAyarla } from "../api/istemci.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [kullanici, setKullanici] = useState(null);
    const [yukleniyor, setYukleniyor] = useState(() => tokenOku() !== null);
    const navigate = useNavigate();

    // Sayfa açılınca: elimizde token varsa hâlâ geçerli mi?
    useEffect(() => {
        if (!tokenOku()) return;
        api.get("/auth/ben")
            .then((cevap) => setKullanici(cevap.data))
            .catch(() => tokenSil())
            .finally(() => setYukleniyor(false));
    }, []);

    // Herhangi bir istekte 401 gelirse (token süresi doldu) otomatik çıkış.
    useEffect(() => {
        yetkisizOlayiniAyarla(() => {
            tokenSil();
            setKullanici(null);
            navigate("/giris", { replace: true, state: { mesaj: "Oturumunuzun süresi doldu." } });
        });
    }, [navigate]);

    async function giris(kullaniciAdi, sifre) {
        const { data } = await api.post("/auth/giris", { kullaniciAdi, sifre });
        tokenYaz(data.token);
        setKullanici(data.kullanici);
        return data.kullanici;
    }

    function cikis() {
        tokenSil();
        setKullanici(null);
        navigate("/");
    }

    const deger = { kullanici, yukleniyor, giris, cikis, adminMi: kullanici?.rol === "admin" };
    return <AuthContext.Provider value={deger}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth, <AuthProvider> içinde kullanılmalı.");
    return ctx;
}
