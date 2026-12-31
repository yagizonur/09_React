/**
 * useDebounce — Bir değerin "gecikmeli kopyasını" verir.
 * Kopya, asıl değer değişmeyi BIRAKTIKTAN bir süre sonra güncellenir.
 *
 * GERÇEK HAYATTAN
 *   Müşteri konuşurken muhasebeci sözünü kesmez. Her yeni kelimede biraz daha bekler;
 *   müşteri yarım saniye susunca "tamam, bitti" der ve işe başlar.
 *
 * KODDA
 *   "telefon" yazılırken her harfte istek atsaydık 7 istek giderdi. Bunun yerine her harf
 *   500 ms'lik süreyi baştan başlatır; süre dolarsa değer güncellenir ve tek istek atılır.
 *
 *   const [arama, setArama] = useState("");
 *   const gecikmeliArama = useDebounce(arama, 500);
 *   useEffect(() => { ...gecikmeliArama ile istek at... }, [gecikmeliArama]);
 */

import { useState, useEffect } from "react";

export function useDebounce(deger, gecikme = 500) {
    const [gecikmeli, setGecikmeli] = useState(deger);

    useEffect(() => {
        // setTimeout: verilen işi süre dolunca BİR KEZ yapar.
        const zamanlayici = setTimeout(() => setGecikmeli(deger), gecikme);

        // TEMİZLİK: React, effect'i yeniden çalıştırmadan hemen önce bu fonksiyonu çağırır.
        // Yani süre dolmadan yeni harf gelirse eski zamanlayıcı iptal olur, süre baştan başlar.
        return () => clearTimeout(zamanlayici);
    }, [deger, gecikme]);

    return gecikmeli;
}
