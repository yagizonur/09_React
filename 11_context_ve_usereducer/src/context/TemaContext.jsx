/**
 * TemaContext — En basit Context örneği (useState + Provider)
 *
 * 3 ADIM
 *   1) createContext()            → kanalı oluştur
 *   2) <TemaContext.Provider>     → değeri yayınla (TemaProvider component'i bunu yapıyor)
 *   3) useContext(TemaContext)    → değeri dinle (useTema hook'u bunu kolaylaştırıyor)
 *
 * useTema() custom hook'u (Proje 9) sayesinde diğer dosyalar TemaContext'i hiç import etmez,
 * sadece useTema() çağırır. Provider dışında kullanılırsa anlaşılır bir hata verir.
 */

import { createContext, useContext, useState, useEffect } from "react";

const TemaContext = createContext(null);

export function TemaProvider({ children }) {
    const [koyu, setKoyu] = useState(false);

    // Tema değişince <body>'ye sınıf ekle/kaldır (index.css'te body.koyu kuralları var).
    useEffect(() => {
        document.body.classList.toggle("koyu", koyu);
    }, [koyu]);

    const deger = { koyu, temaDegistir: () => setKoyu((k) => !k) };

    // children: <TemaProvider> ... </TemaProvider> arasına yazılan her şey
    return <TemaContext.Provider value={deger}>{children}</TemaContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTema() {
    const ctx = useContext(TemaContext);
    if (!ctx) throw new Error("useTema, <TemaProvider> içinde kullanılmalı.");
    return ctx;
}
