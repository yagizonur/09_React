/**
 * AuthContext — "Giriş yapan kullanıcı kim?" bilgisini tüm uygulamaya yayınlar.
 *
 * GERÇEK HAYATTAN
 *   Öğle arasından döndünüz. Güvenlik sizi hatırlamıyor (sayfa yenilendi, state sıfırlandı)
 *   ama kart hâlâ cebinizde (localStorage). Kartı okutursunuz:
 *     geçerliyse  → "Hoş geldiniz Ayşe Hanım", kaldığınız yerden devam
 *     değilse     → kart elinizden alınır, danışmaya dönersiniz
 *
 * KODDA (sayfa açılınca)
 *   Token yoksa → kullanici = null (misafir)
 *   Token varsa → GET /api/auth/ben ile sunucuya sorulur
 *                   başarılıysa  → kullanıcı bilgisi gelir
 *                   hata gelirse → token silinir
 *
 * "yukleniyor" NEDEN VAR?
 *   Kart okuyucu bir an düşünür. Görevli o sırada "kartı yok" deyip sizi geri çevirmemeli.
 *   Cevap gelene kadar kullanici null'dır; KorumaliRota yukleniyor = true iken bekler.
 */

import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { api, tokenOku, tokenYaz, tokenSil, yetkisizOlayiniAyarla } from "../api/istemci.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [kullanici, setKullanici] = useState(null);
    // Token varsa kontrol edilecek demektir → true ile başla. Token yoksa beklenecek bir şey yok → false.
    const [yukleniyor, setYukleniyor] = useState(() => tokenOku() !== null);
    const navigate = useNavigate();

    // Sayfa açılınca bir kez: elimizde token varsa hâlâ geçerli mi?
    //   then → başarılı,  catch → hata,  finally → her iki durumda  (try/catch/finally ile aynı mantık)
    useEffect(() => {
        if (!tokenOku()) return;
        api.get("/auth/ben")
            .then((cevap) => setKullanici(cevap.data))
            .catch(() => tokenSil())
            .finally(() => setYukleniyor(false));
    }, []);

    // istemci.js'e "401 gelirse şunları yap" diye bir fonksiyon bırakıyoruz.
    // O dosya state'i değiştiremediği için işi buradaki fonksiyon yapıyor: otomatik çıkış.
    useEffect(() => {
        yetkisizOlayiniAyarla(() => {
            tokenSil();
            setKullanici(null);
            navigate("/giris", { replace: true, state: { mesaj: "Oturumunuzun süresi doldu." } });
        });
    }, [navigate]);

    // Hata olursa burada yakalamıyoruz; Giris.jsx'teki catch yakalayıp ekranda gösterir.
    async function giris(kullaniciAdi, sifre) {
        const { data } = await api.post("/auth/giris", { kullaniciAdi, sifre });
        tokenYaz(data.token);
        setKullanici(data.kullanici);
        return data.kullanici;
    }

    // Çıkış için sunucuya istek gerekmez: token'ı silince artık hiçbir isteğe eklenmez.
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
