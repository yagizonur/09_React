/**
 * UrunFormu - hem yeni ürün eklemek hem de var olanı düzenlemek için tek form
 *
 * GERÇEK HAYATTAN
 *   Mağazadaki ürün kartı. Yeni ürün için boş kart alınır; düzeltme için eski kart
 *   dolu haliyle açılır. Kartta dört kutu vardır ve her kutunun ÜZERİNDE adı yazar.
 *
 * KODDA
 *   duzenlenen doluysa form o ürünün bilgileriyle, null ise boş açılır.
 *
 *   Proje 7'de her input için ayrı state yazmıştık. Burada kartın tamamı tek nesne:
 *     form = { ad: "", kategori: "", fiyat: "", stok: "" }
 *
 *   Kutunun üzerindeki ad, input'un name'idir. handleChange hangi alanın değişeceğini oradan anlar:
 *     { ...form, [e.target.name]: e.target.value }  →  { ...form, kategori: "Kırtasiye" }
 *   Köşeli parantez "alan adı olarak bu değişkenin DEĞERİNİ kullan" demektir.
 */

import { useState } from "react";

const BOS_FORM = {ad: "", kategori: "", fiyat: "", stok: ""};

function UrunFormu ({duzenlenen, onKaydet, onVazgec}){
    const[form, setForm] = useState(duzenlenen ?? BOS_FORM);
    const[hata, setHata] = useState(null);
    const[kaydediliyor, setKaydediliyor] = useState(false);

    function handleChange(e) {
        setForm({...form, [e.target.name]: e.target.value})
    }

    async function handleSubmit(e) {
        e.preventDefault(); // Form gönderilince sayfanın yenilenmesini engeller.
        setKaydediliyor(true); // Cevap gelene kadar buton pasif: art arda basılıp iki kez kaydedilmesin.

        try{
            // Input'lar her zaman metin verir; sayı alanlarını Number ile çeviriyoruz.
            await onKaydet({...form, fiyat: Number(form.fiyat), stok: Number(form.stok)});
            setForm(BOS_FORM);
            setHata(null);
        }catch(err) {
            setHata(err.message); // Sunucunun doğrulama mesajı (örn: "Ürün adı zorunludur.")
        }finally{
            setKaydediliyor(false);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input name="ad" value={form.ad} onChange={handleChange} required placeholder="Ürün adı" />
            <input name="kategori" value={form.kategori} onChange={handleChange} required placeholder="Kategori" />
            <input name="fiyat" type="number" step="0.01" value={form.fiyat} onChange={handleChange} required placeholder="Fiyat" />
            <input name="stok" type="number" value={form.stok} onChange={handleChange} required placeholder="Stok" />

            <button type="submit" disabled={kaydediliyor}>
                {kaydediliyor ? "Kaydediliyor..." : duzenlenen ? "Güncelle" : "Ekle"}
            </button>
            {/* type="button": bu buton formu GÖNDERMEZ. Yazılmazsa form içindeki buton "submit" sayılır. */}
            {duzenlenen && <button type="button" onClick={onVazgec}>Vazgeç</button>}

            {hata && <p className="hata">{hata}</p>}
        </form>
    );
}

export default UrunFormu;