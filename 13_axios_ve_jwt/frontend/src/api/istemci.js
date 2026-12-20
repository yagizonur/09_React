/**
 * istemci.js — Tüm API istekleri bu tek axios nesnesinden geçer.
 *
 * INTERCEPTOR NEDİR?
 *   İsteğin gitmeden ÖNCE ya da cevabın component'e ulaşmadan ÖNCE geçtiği bir "kontrol noktası".
 *   ASP.NET Core'daki Middleware'e çok benzer (06_MVC/09_Middleware).
 *
 *   component → [istek interceptor] → API → [cevap interceptor] → component
 */

import axios from "axios";

const TOKEN_ANAHTARI = "token";

export const tokenOku = () => localStorage.getItem(TOKEN_ANAHTARI);
export const tokenYaz = (token) => localStorage.setItem(TOKEN_ANAHTARI, token);
export const tokenSil = () => localStorage.removeItem(TOKEN_ANAHTARI);

export const api = axios.create({ baseURL: "/api" });

// 1) İSTEK INTERCEPTOR'U: Token varsa her isteğe ekle.
api.interceptors.request.use((ayar) => {
    const token = tokenOku();
    if (token) ayar.headers.Authorization = `Bearer ${token}`;
    return ayar;
});

// 401 gelince ne yapılacağını AuthContext belirler (çıkış yaptır). Burada sadece "haber veririz".
let yetkisizOlunca = () => {};
export function yetkisizOlayiniAyarla(fn) {
    yetkisizOlunca = fn;
}

// 2) CEVAP INTERCEPTOR'U: Hataları tek tip mesaja çevir, 401'de oturumu kapat.
api.interceptors.response.use(
    (cevap) => cevap,
    (hata) => {
        const durum = hata.response?.status;
        const veri = hata.response?.data;

        // Giriş isteğinin kendi 401'i "şifre yanlış" demektir; oturum kapatmaya gerek yok.
        if (durum === 401 && !hata.config.url.includes("/auth/giris")) yetkisizOlunca();

        // .NET doğrulama hatası: { errors: { Metin: ["..."] } }  veya bizim { mesaj: "..." }
        const dogrulama = veri?.errors ? Object.values(veri.errors).flat().join(" ") : null;
        const mesaj =
            dogrulama ??
            veri?.mesaj ??
            (durum === 401 ? "Oturum süresi doldu, tekrar giriş yapın." :
             durum === 403 ? "Bu işlem için yetkiniz yok." :
             durum ? `Sunucu hatası (${durum})` : "Sunucuya ulaşılamadı. API çalışıyor mu?");

        const yeniHata = new Error(mesaj);
        yeniHata.durum = durum;
        return Promise.reject(yeniHata);
    }
);
