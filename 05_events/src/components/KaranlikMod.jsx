/*
 * Görev: Butona basınca kutunun arka planı koyu, yazısı beyaz olsun; tekrar basınca eski haline dönsün.
 *
 * GERÇEK HAYATTAN
 *   Kapının yanındaki ışık düğmesi: tek düğmeye basarsın, odadaki her şey birlikte
 *   aydınlanır veya kararır. Duvar, masa ve halı için ayrı düğme yoktur.
 *
 * KODDA
 *   1) Tek düğme = tek state: karanlik (true/false)
 *   2) Basılınca tersine çevir: setKaranlik(!karanlik)
 *   3) Arka plan, yazı rengi ve buton yazısı bu tek bilgiden HESAPLANIR (ternary ile).
 */

import { useState } from "react";

function KaranlikMod(){
    const[karanlik, setKaranlik] = useState(false);

    return(
        <div 
        style={{
            // Renkler state'e göre seçiliyor; state değişince yeniden hesaplanıyor.
            background: karanlik ? "#0f172a" : "white",
            color: karanlik ? "white" : "black",
            padding: 24,
            borderRadius: 10,
            border: "1px solid #e2e8f0",
        }}
        >
            <p style={{marginTop: 0}}>Bu kutunun teması butona göre değişir.</p>
            <button onClick={() => setKaranlik(!karanlik)}>
                {karanlik ? "☀️ Aydınlık mod" : "🌙 Karanlık Mod"}
            </button>
        </div>
    );
}

export default KaranlikMod;