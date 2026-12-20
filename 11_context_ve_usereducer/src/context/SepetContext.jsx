/**
 * SepetContext — useReducer + Context birlikte (en çok kullanılan kalıp)
 *
 *   useReducer   → sepetin state'ini ve kurallarını yönetir
 *   Context      → bu state'i ve işlem fonksiyonlarını tüm uygulamaya yayınlar
 *   localStorage → sayfa yenilense de sepet kaybolmasın
 *
 * Component'ler dispatch({ type: ... }) yazmak zorunda kalmasın diye
 * ekle(), artir(), azalt() gibi okunaklı fonksiyonlar hazırlıyoruz.
 */

import { createContext, useContext, useReducer, useEffect } from "react";
import { sepetReducer, sepetOzeti, BASLANGIC } from "./sepetReducer.js";

const SepetContext = createContext(null);

// useReducer'ın 3. parametresi: başlangıç state'ini hesaplayan fonksiyon (sadece ilk çizimde çalışır)
function kayittanYukle() {
    try {
        return JSON.parse(localStorage.getItem("sepet")) ?? BASLANGIC;
    } catch {
        return BASLANGIC;
    }
}

export function SepetProvider({ children }) {
    const [state, dispatch] = useReducer(sepetReducer, BASLANGIC, kayittanYukle);

    // Sepet her değiştiğinde tarayıcıya kaydet
    useEffect(() => {
        try {
            localStorage.setItem("sepet", JSON.stringify(state));
        } catch {
            // Kayıt yapılamazsa uygulama yine çalışsın
        }
    }, [state]);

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
    const ctx = useContext(SepetContext);
    if (!ctx) throw new Error("useSepet, <SepetProvider> içinde kullanılmalı.");
    return ctx;
}
