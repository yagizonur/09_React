/**
 * istemci.js — Tüm API istekleri bu tek axios nesnesinden geçer.
 *
 * GERÇEK HAYATTAN
 *   Yanınızda bir refakatçi var. Her kapıda kartınızı sizin yerinize okutur; kapı açılmazsa
 *   nedenini anlaşılır bir dille size söyler. Siz sadece nereye gideceğinizi söylersiniz.
 *
 * KODDA: INTERCEPTOR ("araya giren")
 *   component → [istek interceptor'u: token'ı ekle] → API
 *   component ← [cevap interceptor'u: hatayı anlaşılır yap] ← API
 *
 *   Her istekte tekrarlanacak işi bir kez buraya yazarız.
 *   ASP.NET Core'daki Middleware'e çok benzer (06_MVC/09_Middleware).
 */

import axios from "axios";

// Token'ın localStorage'da saklandığı ad. Aşağıdaki üç küçük fonksiyon onu okur, yazar, siler.
const TOKEN_ANAHTARI = "token";

export const tokenOku = () => localStorage.getItem(TOKEN_ANAHTARI);
export const tokenYaz = (token) => localStorage.setItem(TOKEN_ANAHTARI, token);
export const tokenSil = () => localStorage.removeItem(TOKEN_ANAHTARI);

// Ortak adres: api.get("/notlar") → /api/notlar
export const api = axios.create({ baseURL: "/api" });

// 1) İSTEK INTERCEPTOR'U: Token varsa isteğin başlığına ekle.
//    Eklenen satır:  Authorization: Bearer eyJhbGciOi...
//    "Bearer" = "taşıyan": "bu token'ı taşıyan kişiye izin ver" anlamında sabit bir kelimedir.
//    Sonda "return ayar" şart; yazılmazsa istek gönderilemez.
api.interceptors.request.use((ayar) => {
    const token = tokenOku();
    if (token) ayar.headers.Authorization = `Bearer ${token}`;
    return ayar;
});

// 401 GELİNCE KİM ÇIKIŞ YAPTIRACAK?
//   Çıkış için kullanıcı state'ini boşaltmak ve /giris'e gitmek gerekir. Ama bu dosya bir component
//   değil; burada useState veya useNavigate kullanılamaz. Çözüm: AuthContext, ne yapılacağını bir
//   fonksiyon olarak buraya bırakır; biz de 401 gelince o fonksiyonu çağırırız.
//     başta          → yetkisizOlunca boş bir fonksiyondur, hiçbir şey yapmaz
//     uygulama açılır → AuthContext, yetkisizOlayiniAyarla(...) ile gerçek fonksiyonu verir
//     401 gelir       → yetkisizOlunca() çalışır, çıkış yapılır
let yetkisizOlunca = () => {};
export function yetkisizOlayiniAyarla(fn) {
    yetkisizOlunca = fn;
}

// 2) CEVAP INTERCEPTOR'U: İlk fonksiyon başarılı cevapları olduğu gibi geçirir.
//    İkincisi hatalarda çalışır: 401'de oturumu kapatır, her hatayı okunabilir bir mesaja çevirir.
api.interceptors.response.use(
    (cevap) => cevap,
    (hata) => {
        // Sunucuya hiç ulaşılamadıysa hata.response yoktur; ?. sayesinde durum undefined olur.
        const durum = hata.response?.status;
        const veri = hata.response?.data;

        // Giriş isteğinin kendi 401'i "şifre yanlış" demektir; oturum kapatmaya gerek yok.
        if (durum === 401 && !hata.config.url.includes("/auth/giris")) yetkisizOlunca();

        // Mesajı şu sırayla arıyoruz; ilk bulunan kullanılır (?? = "yoksa sağdakine geç"):
        //   1) .NET doğrulama hatası:   { errors: { Metin: ["Not metni boş olamaz."] } }
        //   2) Bizim yazdığımız mesaj:  { mesaj: "Kullanıcı adı veya şifre hatalı." }
        //   3) İkisi de yoksa durum koduna göre hazır bir mesaj
        const dogrulama = veri?.errors ? Object.values(veri.errors).flat().join(" ") : null;
        const mesaj =
            dogrulama ??
            veri?.mesaj ??
            (durum === 401 ? "Oturum süresi doldu, tekrar giriş yapın." :
             durum === 403 ? "Bu işlem için yetkiniz yok." :
             durum ? `Sunucu hatası (${durum})` : "Sunucuya ulaşılamadı. API çalışıyor mu?");

        // Promise.reject: hatayı component'e iletir, oradaki catch çalışır (err.message, err.durum).
        // Bunu yapmasaydık component isteğin başarılı olduğunu sanırdı.
        const yeniHata = new Error(mesaj);
        yeniHata.durum = durum;
        return Promise.reject(yeniHata);
    }
);
