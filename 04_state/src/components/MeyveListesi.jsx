/**
 * DİZİ STATE'İ — diziyi DEĞİŞTİRME, yeni bir KOPYA oluştur.
 *
 * GERÇEK HAYATTAN
 *   Görevlinin elinde tabelaya yazılacak listenin kâğıdı var. Kâğıdı satır satır okumaz,
 *   sadece "bana YENİ bir kâğıt verildi mi?" diye bakar.
 *     Eski kâğıda gizlice bir isim eklersen → aynı kâğıt, tabela yenilenmez.
 *     Listeyi yeni kâğıda geçirip verirsen  → yeni kâğıt, tabela yenilenir.
 *
 * KODDA
 *   liste.push("kiraz"); setListe(liste);   ✗  aynı dizi → React ekranı güncellemez
 *   setListe([...liste, "kiraz"]);          ✓  yeni dizi → React ekranı günceller
 *
 * DOĞRU YAZIMLAR (hepsi yeni dizi oluşturur)
 *   Ekleme:     setListe([...liste, yeni])
 *   Silme:      setListe(liste.filter(m => m !== "elma"))
 *   Güncelleme: setListe(liste.map(m => m === "elma" ? "ELMA" : m))
 *
 * KULLANMA (eldeki diziyi değiştirir)
 *   push, pop, splice, sort, liste[0] = ...
 */

import { useState } from "react";

function MeyveListesi(){
    const[liste, setListe] = useState(["elma","armut"])

    return(
        <div>
            {/* join: diziyi aralarına ", "koyarak tek metine çevirir. */}
            <p>Meyveler: <strong>{liste.join(", ")}</strong></p>
        
            {/* Ekleme: eski elemanlar + kiraz -> yeni dizi */}
            <button onClick={() => setListe([...liste, "kiraz"])}>Kiraz Ekle</button>

            {/* Silme: "elma" olmayanları tut -> yeni dizi */}
            <button onClick={() => setListe(liste.filter(m => m !== "elma"))}>Elmaları sil</button>
        
             {/* Tamamen yeni bir dizi vermek de geçerli bir güncellemedir. */}
            <button onClick={() => setListe(["elma","armut"])}>Başa dön</button>
        </div>
    );
}

export default MeyveListesi;
