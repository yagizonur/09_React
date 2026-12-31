/**
 * Butonlar — onClick'in iki kullanımı
 *
 * GERÇEK HAYATTAN
 *   Tek dairelik evin zili: basılınca çalar, başka bilgi gerekmez.        → parametresiz
 *   Apartman zili: her düğme başka daireyi çalar, "hangisi?" bilgisi var.  → parametreli
 *
 * KODDA
 *   1) Parametresiz: onClick={selamVer}
 *   2) Parametreli:  onClick={() => sec("Pizza")}
 *
 * NEDEN İKİNCİSİNDE () => VAR?
 *   sec("Pizza") yazarsan zili takarken çalmış olursun: sayfa çizilirken hemen çalışır.
 *   () => sec("Pizza") ise bir talimattır: "Basılınca sec('Pizza') çalıştır."
 *
 * SONRA NE OLUR?
 *   tıklama → setSecim("Pizza") → yeniden çizim → ekranda "Seçimin: Pizza"
 */

import { useState} from "react";

function Butonlar(){
    const[secim, setSecim] = useState("Henüz seçilmedi");

    // Parametresiz fonksiyon
    function selamVer(){
        alert("Merhaba");
    }

    // Parametreli fonksiyon: hangi yemeğin seçildiğini alır.
    function sec(yemek){
        setSecim(yemek);
    }

    return(
        <div>
            {/* 1) Parametre yok -> sadece adı(parantez YOK) */}
            <button onClick={selamVer}>Selam Ver</button>

                {/* 2) Parametre var -> arrow function ile sar */}
            <button onClick={() => sec("Pizza")}>🍕 Pizza</button>
            <button onClick={() =>sec("Makarna")}>🍝 Makarna</button>

            <p>Seçimin: <strong>{secim}</strong></p>
        </div>
    );
}

export default Butonlar;