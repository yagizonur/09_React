/**
 * SepetPaneli — Sepet içeriği ve işlemler
 *
 * GERÇEK HAYATTAN
 *   Müşteri "hesabımdan 100 TL çekmek istiyorum" der. Bakiye yeter mi, limit aşıldı mı,
 *   bunlara memur karar verir. Kural değişirse müşteriye bir şey öğretmek gerekmez.
 *
 * KODDA
 *   Butonlar sadece ne istendiğini söyler: artir(id), azalt(id), sil(id).
 *   "Adet 0 olursa sepetten çıkar" kuralı burada değil, sepetReducer.js'te durur.
 */

import { useSepet } from "../context/SepetContext.jsx";
import { tl } from "../data/urunler.js";

function SepetPaneli() {
    const { kalemler, artir, azalt, sil, temizle, araToplam, indirim, toplam, kupon } = useSepet();

    if (kalemler.length === 0) {
        return <p className="soluk">Sepetiniz boş. Yukarıdan ürün ekleyin.</p>;
    }

    return (
        <>
            <table>
                <thead>
                    <tr><th>Ürün</th><th>Fiyat</th><th>Adet</th><th>Tutar</th><th></th></tr>
                </thead>
                <tbody>
                    {kalemler.map((k) => (
                        <tr key={k.id}>
                            <td>{k.emoji} {k.ad}</td>
                            <td>{tl(k.fiyat)}</td>
                            <td>
                                <button onClick={() => azalt(k.id)}>−</button>
                                {k.adet}
                                <button onClick={() => artir(k.id)}>+</button>
                            </td>
                            <td>{tl(k.fiyat * k.adet)}</td>
                            <td><button onClick={() => sil(k.id)}>Sil</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <p style={{ textAlign: "right" }}>
                Ara toplam: {tl(araToplam)}<br />
                {kupon && <span className="rozet yesil">{kupon.kod} (−%{kupon.oran}): −{tl(indirim)}</span>}<br />
                <strong style={{ fontSize: 20 }}>Toplam: {tl(toplam)}</strong>
            </p>
            <button onClick={temizle}>Sepeti temizle</button>
            <p className="soluk">Sayfayı yenileyin (F5): sepet localStorage'dan geri gelir.</p>
        </>
    );
}

export default SepetPaneli;
