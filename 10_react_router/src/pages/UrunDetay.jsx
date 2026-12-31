/**
 * UrunDetay — useParams ile adresteki değişken kısmı okumak
 *
 * GERÇEK HAYATTAN
 *   Otel katındaki odaların hepsi aynı düzendedir; hangisinde olduğunu kapı numarasından anlarsın.
 *   Burada da tek bir sayfa var, hangi ürünün gösterileceğini adresteki numara söyler.
 *
 * KODDA
 *   App.jsx'teki rota: <Route path="urunler/:id" ... />
 *   Adres /urunler/3 ise → useParams() bize { id: "3" } verir.
 *
 * DİKKAT: Adresten gelen her şey METİNDİR; sayıyla karşılaştırmadan önce çevirin.
 *   "3" === 3          → false   (en sık yapılan hata)
 *   Number("3") === 3  → true
 *
 * navigate(-1) → geldiğin odaya dön; tarayıcının Geri butonu ile aynıdır.
 */

import { useParams, useNavigate, Link } from "react-router";
import { URUNLER, tl } from "../data/urunler.js";

function UrunDetay() {
    const { id } = useParams();
    const navigate = useNavigate();

    const urun = URUNLER.find((u) => u.id === Number(id));

    // find hiçbir şey bulamazsa undefined döner (ör. adres /urunler/999)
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
            {/* Sonraki ürüne geçiş: component aynı kalır, sadece adresteki id değişir.
                Son üründe basılırsa olmayan bir id'ye gidilir ve "Ürün bulunamadı" görünür. */}
            <button onClick={() => navigate(`/urunler/${urun.id + 1}`)}>Sonraki ürün →</button>
        </>
    );
}

export default UrunDetay;
