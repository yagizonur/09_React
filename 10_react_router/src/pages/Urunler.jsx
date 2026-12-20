/**
 * Urunler — useSearchParams ile filtreyi ADRESTE tutmak
 *
 * Proje 6'da filtreyi useState ile tutmuştuk. Sorunu: sayfayı yenileyince veya adresi
 * birine gönderince filtre kaybolur. Filtreyi adreste tutarsak:
 *   /urunler?kategori=telefon  → yenilense de, paylaşılsa da aynı liste görünür.
 *
 *   const [params, setParams] = useSearchParams();
 *   params.get("kategori")              → "telefon" veya null
 *   setParams({ kategori: "ev" })       → adres /urunler?kategori=ev olur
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
                        {/* Şablon metin ile dinamik adres üretiyoruz */}
                        <Link to={`/urunler/${u.id}`}>Detay →</Link>
                    </div>
                ))}
            </div>
        </>
    );
}

export default Urunler;
