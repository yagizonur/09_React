/**
 * sepetReducer — Sepetle ilgili TÜM kurallar tek bir fonksiyonda
 *
 * GERÇEK HAYATTAN
 *   Gişedeki memur. Eline hesabın şu anki durumu ve bir fiş verilir; fişin TÜRÜNE bakar,
 *   kuralı uygular ve hesabın yeni durumunu yazar.
 *
 * KODDA: reducer(mevcutState, action) → yeniState
 *   action fiştir. Her fişte tür (type) vardır, gerekirse ek bilgi de taşır:
 *     { type: "EKLE",    urun: {...} }
 *     { type: "ARTIR",   id: 3 }
 *     { type: "AZALT",   id: 3 }
 *     { type: "SIL",     id: 3 }
 *     { type: "TEMIZLE" }
 *     { type: "KUPON",   kod: "INDIRIM10" }   ← alıştırma çözümü
 *
 * ALTIN KURAL: Memur eski kaydı karalamaz, yeni kayıt yazar.
 *   State'i ASLA doğrudan değiştirme (push, splice, state.x = ...); YENİ nesne/dizi döndür.
 *   React değişikliği ancak böyle fark eder (Proje 4).
 *
 * Bu dosyada React import'u bile yok, düz JavaScript. Bu yüzden ekran olmadan da denenebilir:
 *   sepetReducer(BASLANGIC, { type: "EKLE", urun: { id: 1, ad: "Kalem", fiyat: 10 } })
 */

export const BASLANGIC = { kalemler: [], kupon: null };

// Geçerli kuponlar. Gerçek projede bu kontrol SUNUCUDA yapılır.
export const KUPONLAR = { INDIRIM10: 10, OGRENCI20: 20 };

export function sepetReducer(state, action) {
    switch (action.type) {
        case "EKLE": {
            const varMi = state.kalemler.find((k) => k.id === action.urun.id);
            if (varMi) {
                // Ürün zaten sepette: yeni satır ekleme, adedini artır.
                //   map her satıra bakar: aradığımız ürünse adedi 1 fazla bir KOPYASINI,
                //   değilse satırı olduğu gibi yeni diziye koyar. (ARTIR ve AZALT da aynı yöntem)
                return {
                    ...state,
                    kalemler: state.kalemler.map((k) => (k.id === action.urun.id ? { ...k, adet: k.adet + 1 } : k)),
                };
            }
            // Ürün sepette yok: ürün bilgilerine adet: 1 ekleyip listenin sonuna koy.
            return { ...state, kalemler: [...state.kalemler, { ...action.urun, adet: 1 }] };
        }

        case "ARTIR":
            return {
                ...state,
                kalemler: state.kalemler.map((k) => (k.id === action.id ? { ...k, adet: k.adet + 1 } : k)),
            };

        case "AZALT":
            return {
                ...state,
                kalemler: state.kalemler
                    .map((k) => (k.id === action.id ? { ...k, adet: k.adet - 1 } : k))
                    .filter((k) => k.adet > 0), // Adet 0'a düşerse sepetten çıkar
            };

        case "SIL":
            return { ...state, kalemler: state.kalemler.filter((k) => k.id !== action.id) };

        case "TEMIZLE":
            return BASLANGIC;

        case "KUPON": {
            // KUPONLAR["INDIRIM10"] → 10.  Listede olmayan kod → undefined → kupon: null
            const kod = action.kod.trim().toUpperCase();
            return { ...state, kupon: KUPONLAR[kod] ? { kod, oran: KUPONLAR[kod] } : null };
        }

        default:
            // Bilinmeyen bir action yazım hatasıdır; sessizce geçmek yerine hemen fark edelim.
            throw new Error("Bilinmeyen action: " + action.type);
    }
}

// Hesaplanan değerler (state'te SAKLANMAZ, her seferinde hesaplanır — Proje 6)
//
// reduce: diziyi tek bir değere indirir; burada toplama yapıyor (LINQ'taki Sum gibi).
//   t = o ana kadarki toplam, k = sıradaki kalem, sondaki 0 = başlangıç toplamı
//   Adetler 2, 1, 3 ise:  0 + 2 = 2  →  2 + 1 = 3  →  3 + 3 = 6
export function sepetOzeti(state) {
    const adet = state.kalemler.reduce((t, k) => t + k.adet, 0);
    const araToplam = state.kalemler.reduce((t, k) => t + k.adet * k.fiyat, 0);
    const indirim = state.kupon ? (araToplam * state.kupon.oran) / 100 : 0;
    return { adet, araToplam, indirim, toplam: araToplam - indirim };
}
