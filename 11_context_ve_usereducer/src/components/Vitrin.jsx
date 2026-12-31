/**
 * Vitrin → UrunKarti
 *
 * GERÇEK HAYATTAN
 *   Sıradaki herkes fişini gişeye kendisi verir. "Benim fişimi de öne uzatır mısın?" diye
 *   aradaki kişileri uğraştırmaz.
 *
 * KODDA
 *   Vitrin (aradaki kişi) sepetle ilgili HİÇBİR ŞEY bilmez; sadece ürünleri listeler.
 *   UrunKarti, ekle fonksiyonunu useSepet() ile kendisi alır.
 *   Context olmasaydı: App → Vitrin → UrunKarti diye "onEkle" prop'unu elden ele taşırdık.
 */

import { URUNLER, tl } from "../data/urunler.js";
import { useSepet } from "../context/SepetContext.jsx";

function UrunKarti({ urun }) {
    const { ekle, kalemler } = useSepet();
    // Bu ürün sepette varsa adedi, yoksa 0.
    //   find bulamazsa undefined döner; ?. sayesinde hata oluşmaz, ?? 0 da "yoksa 0" der.
    const sepettekiAdet = kalemler.find((k) => k.id === urun.id)?.adet ?? 0;

    return (
        <div className="kart">
            <div style={{ fontSize: 36 }}>{urun.emoji}</div>
            <h3>{urun.ad}</h3>
            <p className="soluk">{tl(urun.fiyat)}</p>
            <button onClick={() => ekle(urun)}>Sepete ekle</button>
            {sepettekiAdet > 0 && <span className="rozet yesil">Sepette: {sepettekiAdet}</span>}
        </div>
    );
}

function Vitrin() {
    return (
        <div className="izgara">
            {URUNLER.map((u) => <UrunKarti key={u.id} urun={u} />)}
        </div>
    );
}

export default Vitrin;
