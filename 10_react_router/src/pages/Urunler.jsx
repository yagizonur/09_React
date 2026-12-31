/**
 * Urunler — useSearchParams ile filtreyi ADRESTE tutmak
 *
 * GERÇEK HAYATTAN
 *   Arkadaşına "Ürünler odasındayım" dersen odaya gelir ama nereye bakacağını bilmez.
 *   "Ürünler odası, telefon rafı" dersen tam baktığın yere gelir. Raf bilgisi adreste olmalı.
 *
 * KODDA
 *   Proje 6'da seçili kategoriyi useState'te tutmuştuk; sayfa yenilenince veya adres paylaşılınca
 *   kayboluyordu. Şimdi adreste duruyor: /urunler?kategori=telefon
 *
 *   Kullanımı useState'e benzer:
 *     const [params, setParams] = useSearchParams();
 *     params.get("kategori")         → "telefon" (adreste yoksa null)
 *     setParams({ kategori: "ev" })  → adres /urunler?kategori=ev olur, yeniden çizilir
 *     setParams({})                  → adres /urunler olur, filtre kalkar
 */

import { Link, useSearchParams } from "react-router";
import { URUNLER, KATEGORILER, tl } from "../data/urunler.js";

function Urunler() {
    const [params, setParams] = useSearchParams();
    const secili = params.get("kategori"); // yoksa null

    const liste = secili ? URUNLER.filter((u) => u.kategori === secili) : URUNLER;

    return (
        <>
            <h2>Ürünler</h2>
            <div>
                <button className={!secili ? "secili" : ""} onClick={() => setParams({})}>Tümü</button>
                {KATEGORILER.map((k) => (
                    <button key={k} className={secili === k ? "secili" : ""} onClick={() => setParams({ kategori: k })}>
                        {k}
                    </button>
                ))}
            </div>

            <div className="izgara" style={{ marginTop: 14 }}>
                {liste.map((u) => (
                    <div key={u.id} className="kart">
                        <h3>{u.ad}</h3>
                        <p className="soluk">{tl(u.fiyat)}</p>
                        {/* Her ürünün kendi adresi: /urunler/1, /urunler/2 ... */}
                        <Link to={`/urunler/${u.id}`}>Detay →</Link>
                    </div>
                ))}
            </div>
        </>
    );
}

export default Urunler;
