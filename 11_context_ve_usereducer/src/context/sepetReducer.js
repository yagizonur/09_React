/**
 * sepetReducer — Sepetle ilgili TÜM kurallar tek bir fonksiyonda
 *
 * reducer(mevcutState, action) → yeniState
 *
 * action her zaman bir "type" taşır, gerekirse ek bilgi (urun, id, kod...) taşır:
 *   { type: "EKLE",    urun: {...} }
 *   { type: "ARTIR",   id: 3 }
 *   { type: "AZALT",   id: 3 }
 *   { type: "SIL",     id: 3 }
 *   { type: "TEMIZLE" }
 *   { type: "KUPON",   kod: "INDIRIM10" }   ← alıştırma çözümü
 *
 * ALTIN KURAL: State'i ASLA doğrudan değiştirme (push, splice, state.x = ...).
 *              Her zaman YENİ bir nesne/dizi döndür. React değişikliği ancak böyle fark eder.
 *
 * Bu dosyada React import'u bile yok. Saf JavaScript. Bu yüzden test etmesi çok kolay:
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
                // Zaten sepetteyse adedini artır
                return {
                    ...state,
                    kalemler: state.kalemler.map((k) => (k.id === action.urun.id ? { ...k, adet: k.adet + 1 } : k)),
                };
            }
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
            const kod = action.kod.trim().toUpperCase();
            return { ...state, kupon: KUPONLAR[kod] ? { kod, oran: KUPONLAR[kod] } : null };
        }

        default:
            // Bilinmeyen bir action yazım hatasıdır; sessizce geçmek yerine hemen fark edelim.
            throw new Error("Bilinmeyen action: " + action.type);
    }
}

// Hesaplanan değerler (state'te SAKLANMAZ, her seferinde hesaplanır — Proje 6)
export function sepetOzeti(state) {
    const adet = state.kalemler.reduce((t, k) => t + k.adet, 0);
    const araToplam = state.kalemler.reduce((t, k) => t + k.adet * k.fiyat, 0);
    const indirim = state.kupon ? (araToplam * state.kupon.oran) / 100 : 0;
    return { adet, araToplam, indirim, toplam: araToplam - indirim };
}
