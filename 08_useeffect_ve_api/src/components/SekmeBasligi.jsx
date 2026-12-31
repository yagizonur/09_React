/**
 * SekmeBasligi — bağımlılık dizisi: [sayi]
 *
 * GERÇEK HAYATTAN
 *   Kapıdaki tahtada "3 boş masa" yazar. Garson tahtayı her dakika silip yeniden yazmaz;
 *   boş masa sayısı DEĞİŞİNCE düzeltir.
 *     Boş masa sayısı → sayi     Kapıdaki tahta → sekme başlığı (document.title)
 *
 * KODDA
 *   React her çizimden sonra dizideki değeri bir öncekiyle karşılaştırır:
 *     önce 2, şimdi 3  → değişmiş → effect'i ÇALIŞTIR
 *     önce 3, şimdi 3  → aynı     → effect'i ATLA
 *   Dizi boşsa ([]) değişecek bir şey yoktur; effect bir kez çalışır.
 *
 *   Sekme başlığı React'in çizdiği alanın dışındadır (restoranın kapısı gibi),
 *   bu yüzden useEffect içinde değiştirilir.
 *
 * KURAL: Effect'in içinde kullandığın, değişebilen her değeri diziye yaz.
 *   [sayi] yerine [] yazsaydın başlık hep "0 kez tıklandı" olarak kalırdı.
 */
import { useState, useEffect } from "react";

function SekmeBasligi(){
    const[sayi, setSayi] = useState(0);

    useEffect(() => {
        document.title = `${sayi} kez tıklandı`;
    }, [sayi]); // Sadece "sayi" değiştiğinde çalış

    return(
        <div>
            <button onClick={() => setSayi(sayi + 1)}>Tıkla ({sayi})</button>
            <p className="soluk">Tarayıcı sekmesinin başlığına bak.</p>
        </div>
    );
}

export default SekmeBasligi;