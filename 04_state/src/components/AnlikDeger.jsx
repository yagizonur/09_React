/**
 * "set" HEMEN DEĞİŞTİRMEZ — state, o anki çizimin FOTOĞRAFIDIR
 *
 * GERÇEK HAYATTAN
 *   Skor 0 iken tabelanın fotoğrafını çektin. Sonra gol oldu.
 *   Elindeki fotoğrafa bakarsan hâlâ 0 görürsün. 1'i görmek için YENİ fotoğraf gerekir.
 *
 * KODDA
 *     setSayi(sayi + 1);
 *     console.log(sayi);   // ← hâlâ ESKİ değeri yazar!
 *
 *   Her çizim bir fotoğraftır. setSayi eski fotoğrafı düzeltmez, yenisini ister:
 *     1) setSayi(1)         → React not alır: "sıradaki çizimde değer 1 olacak"
 *     2) console.log(sayi)  → hâlâ eski fotoğraftayız: 0
 *     3) artir() biter      → component yeniden çizilir, artık sayi = 1
 *
 * YENİ DEĞER HEMEN LAZIMSA önce bir değişkende hesapla:
 *     const yeniDeger = sayi + 1;
 *     setSayi(yeniDeger);
 *     console.log(yeniDeger);   // ← doğru değer
 */
import { useState } from "react";

function AnlikDeger(){
    const[sayi, setSayi] = useState(0);
    const[mesaj, setMesaj] = useState("Butona bas ve açıklamayı oku.");

    function artir(){
        setSayi(sayi + 1); // Bir sonraki çizim için yeni değer iste

        // Bu satır hâlâ eski çizimde çalışıyor; bu yüzden mesajda "sayi"nin eski değeri görünür.
        setMesaj(`setSayi(${sayi + 1}) çağrıldı. Ama bu satırda "sayi" hala ${sayi}. Yani değer bir sonraki çizimde gelir.`);
    }

    return(
        <div>
            <p style={{fontSize: 28, fontWeight: 700, margin: "0 0 8px"}}>{sayi}</p>
            <button onClick={artir}>Artır</button>
            <p className="soluk">{mesaj}</p>
        </div>
    );
}

export default AnlikDeger;