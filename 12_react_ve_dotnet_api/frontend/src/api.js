// GERÇEK HAYATTAN: Mağazanın sipariş telefonu. Numara ve konuşma kuralları tek yerde yazılıdır;
// çalışanlar numarayı ezberlemez, sadece "ürün ekle", "ürün sil" der.
//
// Backend'e (ASP.NET Core Web API) giden bütün istekler bu dosyada.
// Component'ler adresleri ve axios'u bilmez, sadece urunEkle(...) gibi fonksiyonları çağırır.
// "/api/..." istekleri vite.config.js'teki proxy ile http://localhost:5000'e gider.

// AXIOS NEDİR? fetch gibi istek atmaya yarayan bir kütüphane. fetch'e göre bizim yerimize yaptıkları:
// - Gönderilen nesneyi JSON'a çevirir ve "Content-Type: application/json" başlığını ekler.
// - Gelen JSON'u kendisi okur; veri doğrudan cevap.data içindedir.
// - Hata kodlarında (400, 404, 500...) kendisi hata fırlatır; cevap.ok kontrolü gerekmez.
// Aynı işin fetch ile yazılmış hali: api.fetch.js

import axios from "axios";

// Ortak adresi bir kez yazıyoruz; isteklerde sadece devamı yazılır.
//   api.get("")     → /api/urunler
//   api.put("/5")   → /api/urunler/5
const api = axios.create({baseURL : "/api/urunler"});

// INTERCEPTOR ("araya giren"): depodan gelen koliyi rafa koymadan önce kontrol eden görevli gibi.
// Her cevap, component'e ulaşmadan önce buradan geçer.
// İki fonksiyon alır: ilki başarılı cevaplar, ikincisi hatalar için.
//   Başarılıysa → olduğu gibi geçir.
//   Hataysa     → anlaşılır bir mesaja çevir.
// Doğrulama hatasında .NET şöyle cevap verir: { errors: { Ad: ["Ürün adı zorunludur."] } }
// Mesajları tek metinde birleştiriyoruz; component'ler err.message ile okuyor.
api.interceptors.response.use(
    (cevap) => cevap,
    (hata) => {
        const errors = hata.response?.data?.errors;
        const mesajlar = errors ? Object.values(errors).flat().join(" ") : null;
        const durum = hata.response?.status ?? "bağlantı yok";
        // Promise.reject: "bu istek hâlâ hatalı" der. Böylece component'teki catch çalışır.
        // Yazmasaydık axios hatayı çözülmüş sayar, istek başarılıymış gibi devam ederdi.
        return Promise.reject(new Error(mesajlar ?? `Sunucu hatası (${durum})`))
    }
);

// .then((cevap) => cevap.data): cevabın içinden sadece veriyi alıp döndür.
export const urunleriGetir = () => api.get("").then((cevap) => cevap.data);
export const urunEkle = (urun) => api.post("",urun).then((cevap) => cevap.data);
export const urunGuncelle = (id, urun) => api.put(`/${id}`, urun).then((cevap) => cevap.data);
// Silmede sunucu 204 döner ve gövde boştur.
export  const urunSil = (id) => api.delete(`/${id}`).then(() => null);