/**
 * useDebounce — Değer değişmeyi BIRAKTIKTAN bir süre sonra güncellenen kopyasını verir.
 *
 * Neden? Arama kutusuna "telefon" yazarken her harfte API'ye istek atmak istemeyiz (7 istek).
 * Kullanıcı yazmayı bırakıp 500 ms beklediğinde tek istek atarız.
 *
 *   const [arama, setArama] = useState("");
 *   const gecikmeliArama = useDebounce(arama, 500);
 *   useEffect(() => { ...gecikmeliArama ile istek at... }, [gecikmeliArama]);
 */

import { useState, useEffect } from "react";

export function useDebounce(deger, gecikme = 500) {
    const [gecikmeli, setGecikmeli] = useState(deger);

    useEffect(() => {
        const zamanlayici = setTimeout(() => setGecikmeli(deger), gecikme);
        // Değer süre dolmadan yine değişirse eski zamanlayıcı iptal edilir, sayaç baştan başlar.
        return () => clearTimeout(zamanlayici);
    }, [deger, gecikme]);

    return gecikmeli;
}
