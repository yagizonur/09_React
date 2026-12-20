/**
 * Vitrin → UrunKarti
 *
 * Vitrin sepetle ilgili HİÇBİR ŞEY bilmiyor; sadece ürünleri listeliyor.
 * UrunKarti ise useSepet() ile ekle fonksiyonunu doğrudan alıyor.
 * Prop drilling yok: Vitrin'e "onEkle" props'u vermemize gerek kalmadı.
 */

import { URUNLER, tl } from "../data/urunler.js";
import { useSepet } from "../context/SepetContext.jsx";

function UrunKarti({ urun }) {
    const { ekle, kalemler } = useSepet();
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
