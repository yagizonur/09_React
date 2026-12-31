/**
 * AgirListe — useMemo ile ağır bir hesabın sonucunu saklamak
 *
 * GERÇEK HAYATTAN
 *   Muhasebeci yıllık hesabı saatlerce uğraşıp çıkardı ve dosyaladı. Büronun duvarı boyandı
 *   diye hesabı baştan yapmaz; rakamlar aynıysa dosyadaki sonucu verir.
 *     Duvarın rengi → koyuTema     Rakamlar → arama     Dosya → useMemo
 *
 * DENEY (önce F12 → Console'u açın)
 *   1) "useMemo kullan" kutusunu KAPATIN, "Temayı değiştir"e art arda basın.
 *      Her basışta "Filtre hesaplandı" yazar ve buton geç tepki verir.
 *   2) Kutuyu AÇIN, temayı yine değiştirin. Konsol sessiz kalır, renk hemen değişir.
 *   (Geliştirme sırasında StrictMode yüzünden mesaj ikişer kez görünebilir.)
 *
 * KODDA
 *   useMemo önce dizideki değerlere bakar: arama değişti mi?
 *     hayır → hesabı hiç yapmaz, sakladığı sonucu verir
 *     evet  → yeniden hesaplar ve yeni sonucu saklar
 */

import { useState, useMemo } from "react";

// 20.000 sahte ürün: { id: 1, ad: "Ürün 1" }, { id: 2, ad: "Ürün 2" } ...
// Component'in DIŞINDA olduğu için bir kez oluşturulur, her çizimde değil.
// Array.from({ length: n }, fn): n elemanlı dizi yapar. fn'in ikinci parametresi (i) sıra numarasıdır;
// "_" ise "ilk parametreyi kullanmıyorum" demenin yaygın yoludur.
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

    // Hook'lar if içinde çağrılamaz. Bu yüzden useMemo'yu HER ZAMAN çağırıyor, kapalıysa null döndürüyoruz.
    // Alt satırda: kutu açıksa saklanan sonucu al, kapalıysa filtreyi doğrudan çalıştır.
    // (memoAcik yalnızca bu deney için var. Normalde tek satır yeter:
    //  const sonuc = useMemo(() => filtrele(liste, arama), [liste, arama]); )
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
