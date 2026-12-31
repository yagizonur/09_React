/**
 * YaziKutusu — onChange ve event nesnesi (e)
 *
 * GERÇEK HAYATTAN
 *   Görüntülü zil: sadece "zil çaldı" demez, kapıdakinin görüntüsünü de gönderir.
 *   onChange de sadece "bir şey yazıldı" demez; NE yazıldığını e ile gönderir.
 *
 * KODDA
 *   onChange, input'un içeriği her değiştiğinde (her tuşta) çalışır.
 *     e.target         → olayın olduğu eleman (burada <input>)
 *     e.target.value   → input'taki güncel metin
 *
 *   Sen sadece parametreyi yazarsın: function yazildi(e) { ... }
 *   Fonksiyonu çağıran ve e'yi dolduran React'tir.
 *
 * SONRA NE OLUR?
 *   "a" yazılır → yazildi(e) çalışır → setYazi("a") → yeniden çizim → ekranda "Yazdığın: a"
 */
import { useState } from "react";

function YaziKutusu() {
    const [yazi, setYazi] = useState("");

    function yazildi(e) {
        setYazi(e.target.value); // Input'taki metni state'e kopyala
    }

    return (
        <div>
            {/* yazildi fonksiyonunun kendisini veriyoruz; React onu e ile çağıracak.*/}
            <input onChange={yazildi} placeholder="Bir şey yaz..." />

            <p>Yazdığın: <strong>{yazi}</strong></p>

            {/* State'ten hesaplanan bir değer: metnin uzunluğu */}
            <p className="soluk">Karakter sayısı: {yazi.length}</p>
        </div>
    );
}

export default YaziKutusu;