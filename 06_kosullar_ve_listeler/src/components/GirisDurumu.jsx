/**
 * GirisDurumu — koşullu gösterimin iki yolu
 *
 * GERÇEK HAYATTAN
 *   Vestiyerin kapısındaki tabela: ya "AÇIK" ya "KAPALI" yazar, boş kalmaz.   → ternary
 *   "Unutulan eşya var" notu: varsa asılır, yoksa hiç asılmaz.                → &&
 *
 * KODDA
 *   girisYapti ? <h3>Hoş geldiniz</h3> : <p>Lütfen giriş yapın</p>    → biri mutlaka görünür
 *   bildirimSayisi > 0 && <p>...</p>                                  → ya görünür ya görünmez
 *
 * && TUZAĞI
 *   JavaScript'te "a && b": a yanlış sayılırsa (false, 0, "", null) sonuç a'nın KENDİSİDİR.
 *   React false ve null'ı ekrana basmaz ama 0'ı BASAR:
 *     bildirimSayisi && ...       sayı 0 iken sonuç 0     → ekranda "0" görünür   ✗
 *     bildirimSayisi > 0 && ...   sayı 0 iken sonuç false → ekranda bir şey yok   ✓
 */

import { useState } from "react";

function GirisDurumu(){
    const[girisYapti, setGirisYapti] = useState(false);
    const[bildirimSayisi, setBildirimSayisi] = useState(0);

    return(
        <div>
            {/* Buton yazısı da koşula göre değişiyor */}
            <button onClick={() => setGirisYapti(!girisYapti)}>
                {girisYapti ? "Çıkış Yap" : "Giriş Yap"}
            </button>
            <button onClick={() => setBildirimSayisi(bildirimSayisi + 1)}>Bildirim gönder</button>

            {/* Ternary: iki seçenekten biri mutlaka gösterilir */}
            {girisYapti ? <h3>Hoş geldiniz 🎉</h3> : <p>Lütfen giriş yapın.</p>}

            {bildirimSayisi > 0 && <p className="rozet yesil">{bildirimSayisi} yeni bildirim</p>}
        </div>
    );
}

export default GirisDurumu;