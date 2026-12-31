/**
 * NotTablosu — nesne dizisini tabloya çevirmek + filtre
 *
 * GERÇEK HAYATTAN
 *   "Sadece siyah montları göster" denince görevli siyah montlar için ikinci bir vestiyer kurmaz.
 *   Aynı askılara bakar, siyah olanları gösterir. İkinci vestiyer kursaydı, alınan bir montu
 *   ikisinden de düşmesi gerekirdi; birini unutursa kayıtlar karışırdı.
 *
 * KODDA
 *   State'te sadece İSTEK durur: sadeceGecenler (true/false).
 *   Gösterilecek liste state DEĞİLDİR; her çizimde asıl listeden hesaplanır.
 *   KURAL: Hesaplanabilen şeyi hesapla, saklama.
 *
 * Bu dosyada üç şey birleşiyor:
 *   1) map: her öğrenci bir tablo satırı (<tr>) olur
 *   2) ternary: nota göre "Geçti" veya "Kaldı" rozeti
 *   3) filter: butona basılınca sadece geçenler
 */

import { useState } from "react";

// Her öğrencinin benzersiz id'si var -> key olarak bunu kullanacağız
// Gerçek projede bu veri veritabanından, bir API aracılığıyla gelir (Proje 12).
const ogrenciler = [
    {id: 1, ad: "Ercan", not: 85},
    {id: 2, ad: "Fatih", not: 45},
    {id: 3, ad: "Onur", not: 72},
    {id: 4, ad: "Arda", not: 39},
];

function NotTablosu(){
    const[sadeceGecenler, setSadeceGecenler] = useState(false);

    // Her çizimde(render) yeniden hesaplanıyor.
    // sadeceGecenler true ise   -> notu 50 ve üstü olanlar
    // false ise                 -> hepsi 
    const gosterilecek = sadeceGecenler ? ogrenciler.filter(o => o.not >= 50) : ogrenciler;

    return(
        <div>
            <button onClick={() => setSadeceGecenler(!sadeceGecenler)}>
            {sadeceGecenler ? "Hepsini göster" : "Sadece geçenleri göster"}
            </button>

            <table style={{marginTop: 10}}>
                <thead>
                    <tr><th>Ad</th><th>Not</th><th>Durum</th></tr>
                </thead>
                <tbody>
                    {/* Her öğrenci bir <tr> satırına dönüşüyor. 
                        key, map'in döndürdüğü EN DIŞTAKİ elemana yazılır: burada <td>'ye değil <tr>'ye.
                    */}
                    {gosterilecek.map(o => (
                    <tr key={o.id}>
                        <td>{o.ad}</td>
                        <td>{o.not}</td>
                        <td>
                            {/* Her satırda ayrı koşul: nota göre rozet rengi ve yazısı */}
                            <span className={o.not >= 50 ? "rozet yesil" : "rozet kirmizi"}>
                                {o.not >= 50 ? "Geçti" : "Kaldı"}
                            </span>
                        </td>
                    </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default NotTablosu;