/*
 * Görev: Ad, numara ve bölüm alan bir kart yazıp App içinde 4 kez kullanmak.
 *
 * GERÇEK HAYATTAN
 *   Dört müşteri, dört aynı bardak, dört farklı isim. Tek bir bardak tasarımı hepsine yeter.
 *
 * KODDA
 *   1) Proje 2'deki Kartvizit'te bilgiler component'in İÇİNDEYDİ → hep aynı kişi.
 *   2) Burada bilgiler props ile DIŞARIDAN geliyor → her kullanımda farklı kişi.
 *
 * Dikkat: numara bir sayı olduğu için tırnakla değil { } ile gönderildi: numara={101}
 */

function OgrenciKarti({ad, numara, bolum}){
    return(
        <div className="kart">
            <h3>{ad}</h3>
            <p style={{margin: "0 0 8px"}}>No: {numara}</p>
            <span className="rozet">
                {bolum}
            </span>
        </div>
    );
}

export default OgrenciKarti;
