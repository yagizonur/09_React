/**
 * TemaContext — En basit Context örneği (useState + Provider)
 *
 * BANKADA                                   KODDA
 *   1) Duvara bir ekran asılır              const TemaContext = createContext(null)
 *   2) Ekrana bilgi yazılır                 <TemaContext.Provider value={deger}>  (TemaProvider yapıyor)
 *   3) İsteyen ekrana bakar                 useContext(TemaContext)               (useTema yapıyor)
 *
 * Ekran sadece şubenin içinden görünür: useTema() da ancak <TemaProvider> içinde çalışır.
 *
 * NEDEN useTema()?
 *   Bu custom hook (Proje 9) olmasaydı her dosyada hem useContext'i hem TemaContext'i import
 *   etmemiz gerekirdi. Ayrıca Provider dışında kullanılırsa sorunu açıkça söyleyen bir hata veriyor.
 */

import { createContext, useContext, useState, useEffect } from "react";

const TemaContext = createContext(null);

export function TemaProvider({ children }) {
    const [koyu, setKoyu] = useState(false);

    // <body> React'in çizdiği alanın dışındadır; ona dokunmak yan etkidir, bu yüzden useEffect (Proje 8).
    // toggle("koyu", koyu): koyu true ise sınıfı ekler, false ise kaldırır. Renkler index.css'te.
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
