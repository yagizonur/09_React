/**
 * UrunDetay — useParams ile adresteki değişkeni okumak
 *
 * App.jsx'te rota: <Route path="urunler/:id" ... />
 * Adres /urunler/3 ise → useParams() = { id: "3" }
 *
 * DİKKAT: Adresten gelen her şey METİNDİR. Sayı ile karşılaştırmadan önce Number() ile çevirin.
 *   "3" === 3  → false   (en sık yapılan hata)
 *
 * useNavigate(-1) → tarayıcının Geri butonu ile aynı.
 */

import { useParams, useNavigate, Link } from "react-router";
import { URUNLER, tl } from "../data/urunler.js";

function UrunDetay() {
    const { id } = useParams();
    const navigate = useNavigate();

    const urun = URUNLER.find((u) => u.id === Number(id));

    // Olmayan bir ürün numarası girildiyse
    if (!urun) {
        return (
            <>
                <h2>Ürün bulunamadı</h2>
                <p className="hata">{id} numaralı ürün yok.</p>
                <Link to="/urunler">Ürünlere dön</Link>
            </>
        );
    }

    return (
        <>
            <h2>{urun.ad}</h2>
            <span className="rozet">{urun.kategori}</span>
            <p>{urun.aciklama}</p>
            <p><strong>{tl(urun.fiyat)}</strong></p>
            <button onClick={() => navigate(-1)}>← Geri</button>
            {/* Önceki / sonraki ürüne geçiş: aynı component, farklı id */}
            <button onClick={() => navigate(`/urunler/${urun.id + 1}`)}>Sonraki ürün →</button>
        </>
    );
}

export default UrunDetay;
