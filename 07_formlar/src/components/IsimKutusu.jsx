/**
 * IsimKutusu — controlled input'un en basit hali
 *
 * GERÇEK HAYATTAN
 *   Sen söylersin, garson deftere yazar.              → onChange  (kullanıcı → state)
 *   Garson defterde ne varsa sana onu okur.           → value     (state → input)
 *   Defterdeki satır silinirse okuyacak bir şey kalmaz. → "Temizle" butonu
 *
 * KODDA
 *   "Temizle" input'a hiç dokunmaz, sadece state'i boşaltır: setIsim("").
 *   Input state'i gösterdiği için kendiliğinden boşalır.
 *   Düz JS'de input'u bulup input.value = "" yazmamız gerekirdi.
 */

import { useState } from "react";

function IsimKutusu(){
    const[isim, setIsim] = useState(""); // Başlangıçta boş metin

    return(
        <div>
            <input 
            value={isim}                            // 1. Input, state'teki değeri gösterir.
            onChange={e => setIsim(e.target.value)} // 2. Yazılınca state güncellenir.
            placeholder="Adınız..."
            />
            {/* 3. State değiştiği için bu satır her tuşta anında güncellenir. */}
            <p>Merhaba <strong>{isim}</strong></p>

            {/* Ters yön: input'a dokunmadan state'i boşaltıyoruz, input da boşalıyor */}
            <button onClick={() => setIsim("")}>Temizle</button>
        </div>
    );
}

export default IsimKutusu;