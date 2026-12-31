/*
 * Görev: Her tıklamada artan bir sayaç. Sayı 10'u geçince yazı kırmızı olsun.
 *
 * GERÇEK HAYATTAN
 *   Tabelada skor yazıyorsa "kim önde?" için ayrı bir görevli gerekmez; skora bakan anlar.
 *   Ayrı görevli olsaydı biri güncellemeyi unutur, ikisi çelişirdi.
 *
 * KODDA
 *   1) Beğeni sayısı zamanla değişiyor → state: useState(0)
 *   2) Tıklanınca bir artıyor → setBegeni(begeni + 1)
 *   3) Renk sayıdan belli → state DEĞİL, hesap: begeni > 10 ? "red" : "black"
 *
 * KURAL: Başka bir state'ten hesaplanabilen bilgiyi ayrıca state'te tutma.
 */

import { useState } from "react";

function BegeniButonu(){
    const[begeni, setBegeni] = useState(0);

    return(
        <button 
        onClick={() => setBegeni(begeni + 1)}
        // Renk, begeni sayısından hesaplanıyor; renk için ayrı bir state yok 
        style={{color: begeni > 10 ? "red" : "black"}}
        >
            ❤️{begeni} beğeni
        </button>
    );
}

export default BegeniButonu;