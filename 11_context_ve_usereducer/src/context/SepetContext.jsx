/**
 * SepetContext — useReducer + Context birlikte (en çok kullanılan kalıp)
 *
 * GERÇEK HAYATTAN: şubenin tamamı burada bir araya geliyor
 *   Memur (kurallar)              → sepetReducer
 *   Duvardaki ekran (yayın)       → Context
 *   Gece kasada saklanan defter   → localStorage (sayfa yenilense de sepet durur)
 *   Hazır basılı fişler           → ekle(), artir(), azalt()...
 *
 * KODDA: "Sepete ekle"ye basılınca
 *   1) UrunKarti     ekle(urun) çağırır                      → hazır fişi doldurur
 *   2) Bu dosya      dispatch({ type: "EKLE", urun }) yapar  → fişi gişeye verir
 *   3) sepetReducer  yeni sepeti hesaplayıp döndürür         → memur işlemi yapar
 *   4) React         state'i günceller, Provider'ı yeniden çizer
 *   5) Provider      yeni değeri yayınlar                    → ekran güncellenir, bakan herkes görür
 */

import { createContext, useContext, useReducer, useEffect } from "react";
import { sepetReducer, sepetOzeti, BASLANGIC } from "./sepetReducer.js";

const SepetContext = createContext(null);

// Kayıtlı sepeti okur. Kayıt yoksa (null) veya bozuksa boş sepetle başlar.
function kayittanYukle() {
    try {
        return JSON.parse(localStorage.getItem("sepet")) ?? BASLANGIC;
    } catch {
        return BASLANGIC;
    }
}

export function SepetProvider({ children }) {
    // 1. parametre: kurallar   2. parametre: başlangıç state'i
    // 3. parametre: başlangıç state'ini hesaplayan fonksiyon. Sadece ilk çizimde çalışır ve
    //    state onun döndürdüğü değerle başlar.
    const [state, dispatch] = useReducer(sepetReducer, BASLANGIC, kayittanYukle);

    // Sepet her değiştiğinde tarayıcıya kaydet
    useEffect(() => {
        try {
            localStorage.setItem("sepet", JSON.stringify(state));
        } catch {
            // Kayıt yapılamazsa uygulama yine çalışsın
        }
    }, [state]);

    // Yayınlanacak paket: useSepet() çağıran component'ler tam olarak bu nesneyi alır.
    const deger = {
        kalemler: state.kalemler,
        kupon: state.kupon,
        ...sepetOzeti(state), // adet, araToplam, indirim, toplam
        ekle: (urun) => dispatch({ type: "EKLE", urun }),
        artir: (id) => dispatch({ type: "ARTIR", id }),
        azalt: (id) => dispatch({ type: "AZALT", id }),
        sil: (id) => dispatch({ type: "SIL", id }),
        temizle: () => dispatch({ type: "TEMIZLE" }),
        kuponUygula: (kod) => dispatch({ type: "KUPON", kod }),
    };

    return <SepetContext.Provider value={deger}>{children}</SepetContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSepet() {
    // <SepetProvider> dışında kullanılırsa ctx null gelir; ne yapılacağını söyleyen bir hata verelim.
    const ctx = useContext(SepetContext);
    if (!ctx) throw new Error("useSepet, <SepetProvider> içinde kullanılmalı.");
    return ctx;
}
