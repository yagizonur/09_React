/**
 * AgirListe — useMemo ile ağır bir hesabı önbelleğe almak
 *
 * DENEY
 *   1) "useMemo kullan" kutusunu KAPATIN. "Temayı değiştir" butonuna art arda basın.
 *      F12 → Console: her basışta "Filtre hesaplandı" yazar. Tema ile filtrenin ilgisi yok!
 *   2) Kutuyu AÇIN, tekrar temaya basın. Konsol sessiz kalır; sadece arama değişince hesaplanır.
 *
 * NEDEN?
 *   Tema state'i değişince component baştan çalışır. useMemo olmadan filtre de baştan yapılır.
 *   useMemo, bağımlılıkları ([arama]) değişmediyse bir önceki sonucu geri verir.
 */

import { useState, useMemo } from "react";

// 20.000 sahte ürün. Component DIŞINDA bir kez oluşturulur (her çizimde değil).
const URUNLER = Array.from({ length: 20000 }, (_, i) => ({ id: i + 1, ad: `Ürün ${i + 1}` }));

// Bilerek yavaşlatılmış filtre (gerçek hayatta ağır bir hesap gibi düşünün)
function yavasFiltrele(liste, arama) {
    console.log("Filtre hesaplandı:", arama);
    const baslangic = performance.now();
    while (performance.now() - baslangic < 150) { /* 150 ms boşuna bekle */ }
    return liste.filter((u) => u.ad.includes(arama));
}

function AgirListe() {
    const [arama, setArama] = useState("");
    const [koyuTema, setKoyuTema] = useState(false);
    const [memoAcik, setMemoAcik] = useState(true);

    // Hook kuralı: useMemo'yu if içinde çağıramayız. Bu yüzden ikisini de her zaman çağırıp birini seçiyoruz.
    const memoluSonuc = useMemo(() => (memoAcik ? yavasFiltrele(URUNLER, arama) : null), [arama, memoAcik]);
    const sonuc = memoAcik ? memoluSonuc : yavasFiltrele(URUNLER, arama);

    const stil = {
        padding: 12,
        borderRadius: 10,
        background: koyuTema ? "#0f172a" : "var(--yuzey-2)",
        color: koyuTema ? "white" : "inherit",
    };

    return (
        <div>
            <label>
                <input type="checkbox" checked={memoAcik} onChange={(e) => setMemoAcik(e.target.checked)} />
                useMemo kullan
            </label>
            <br />
            <input value={arama} onChange={(e) => setArama(e.target.value)} placeholder="Ara (ör. 123)" />
            <button onClick={() => setKoyuTema(!koyuTema)}>Temayı değiştir</button>

            <div style={stil}>
                <strong>{sonuc.length}</strong> ürün bulundu. İlk 5: {sonuc.slice(0, 5).map((u) => u.ad).join(", ")}
            </div>
        </div>
    );
}

export default AgirListe;
