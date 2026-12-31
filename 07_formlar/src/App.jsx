/**
 * PROJE 7 — Formlar
 *
 * ═══════════════════════════════════════════════════════════════════
 *  GERÇEK HAYATTAN: GARSONUN SİPARİŞ DEFTERİ
 * ═══════════════════════════════════════════════════════════════════
 *  Sen söylersin, garson deftere yazar, sonra defterden sana okur. Mutfak konuşulanlara
 *  değil DEFTERE bakar. Defterde ne yazıyorsa sipariş odur.
 *
 *    Söylediğin          → input'a yazdığın
 *    Defter              → state
 *    Garsonun yazması    → onChange
 *    Defterden okuması   → value
 *    "Siparişi gönder"   → onSubmit
 *
 * ═══════════════════════════════════════════════════════════════════
 *  KODDA: CONTROLLED INPUT (kontrollü alan)
 * ═══════════════════════════════════════════════════════════════════
 *    const [isim, setIsim] = useState("");
 *    <input value={isim} onChange={e => setIsim(e.target.value)} />
 *
 *  Her tuşta aynı döngü yaşanır:
 *    "A" yazılır → onChange → setIsim("A") → yeniden çizim → input value'dan "A" gösterir
 *
 *  onChange yazmazsan garson deftere hiçbir şey yazmaz: input kilitlenir, yazdığın görünmez.
 *
 * ═══════════════════════════════════════════════════════════════════
 *  FORM GÖNDERME
 * ═══════════════════════════════════════════════════════════════════
 *    <form onSubmit={handleSubmit}> ... <button type="submit">Kaydet</button> </form>
 *
 *    function handleSubmit(e) {
 *      e.preventDefault();   // ← İLK SATIR
 *      ...
 *    }
 *
 *  Tarayıcı form gönderilince kendiliğinden SAYFAYI YENİLER. Bu, garsonun her siparişten sonra
 *  defteri çöpe atması gibidir: bütün state silinir. e.preventDefault() "atma, bende kalsın" demektir.
 *
 *  onSubmit hem butona tıklanınca hem input'ta Enter'a basılınca çalışır.
 *  Bu yüzden butona onClick yerine forma onSubmit veririz.
 *
 * C# BENZETMESİ: Controlled input ≈ WPF'teki TwoWay binding'in elle yazılmış hali.
 */

import IsimKutusu from "./components/IsimKutusu.jsx";
import KayitFormu from "./components/KayitFormu.jsx";
import UrunEkle from "./components/UrunEkle.jsx";

// Konuyu ekranda anlatan parçalar (ders/ klasörü sadece sayfanın görünümü içindir)
import SiparisDefteri from "./ders/SiparisDefteri.jsx";
import Yazim from "./ders/Yazim.jsx";
import Ornek from "./ders/Ornek.jsx";
import Sorular from "./ders/Sorular.jsx";
import "./ders/ders.css";

function App() {
  return (
    <div className="sayfa ders">
      <header className="sayfa-basligi">
        <small>Proje 7</small>
        <h1>Formlar</h1>
        <p>Form alanlarını state ile yönetmek ve formu göndermek.</p>
      </header>

      <section className="konu">
        <h2>Yazdığın harf nereye gider?</h2>
        <p>
          Lokantada garson söylediğini deftere yazar, sonra defterden sana okur. Mutfak konuşulana değil
          <strong> deftere</strong> bakar. React'te defter state'tir: input ne yazdığını kendisi saklamaz,
          state'te yazanı gösterir.
        </p>
        <SiparisDefteri />
      </section>

      <section className="konu">
        <h2>Nasıl yazılır?</h2>
        <p>İki yön birlikte yazılır. Buna kontrollü alan (controlled input) denir.</p>
        <Yazim
          kod={'const [isim, setIsim] = useState("");\n\n<input\n  value={isim}\n  onChange={e => setIsim(e.target.value)}\n/>'}
          parcalar={[
            { ad: "value={isim}", aciklama: "Defterden okumak: input, state'te ne varsa onu gösterir." },
            { ad: "onChange", aciklama: "Garsonun duyması: her tuşta çalışır." },
            { ad: "setIsim(e.target.value)", aciklama: "Deftere yazmak: yeni metin state'e girer." },
          ]}
        />
      </section>

      <Ornek
        no="1"
        baslik="Kontrollü input"
        dosya="IsimKutusu.jsx"
        hayattan="Defterdeki satır silinirse garsonun okuyacağı bir şey kalmaz. Temizle butonu da input'a değil, deftere dokunur."
        kod={`
<input value={isim} />
// ✗ onChange yok: kutu kilitlenir

<input
  value={isim}
  onChange={e => setIsim(e.target.value)}
/>
// ✓

<button onClick={() => setIsim("")}>Temizle</button>
        `}
        dene={[
          "Kutuya adını yaz: alttaki yazı her tuşta değişir.",
          "Temizle'ye bas: state boşaldı, kutu da boşaldı.",
          "IsimKutusu.jsx'te onChange satırını sil ve yazmayı dene. Sonra geri koy.",
        ]}
        sonuc="Kutuyu değiştirmek istiyorsan state'i değiştir."
      >
        <IsimKutusu />
      </Ornek>

      <Ornek
        no="2"
        baslik="Formu göndermek ve listeye eklemek"
        dosya="KayitFormu.jsx"
        hayattan="Sipariş tamamlanınca mutfağa giden listeye geçer, defterin üst sayfası yeni müşteri için boşalır."
        kod={`
function handleSubmit(e) {
  e.preventDefault(); // ✓ sayfa yenilenmez

  setKayitlar([...kayitlar,
    { id: Date.now(), ad, email }]);

  setAd("");
  setEmail("");
}

<form onSubmit={handleSubmit}>
        `}
        dene={[
          "Ad boşken Kaydet butonunun tıklanamadığını gör.",
          "Adını yazıp Enter'a bas: butona basmadan da kaydedilir.",
        ]}
        sonuc="preventDefault yazılmazsa tarayıcı sayfayı yeniler ve bütün state silinir."
      >
        <KayitFormu />
      </Ornek>

      <Ornek
        cozum
        no="✓"
        baslik="Alıştırma çözümü: ürün ekleme formu"
        dosya="UrunEkle.jsx"
        hayattan="Garson fiyatları yazı gibi yan yana koyarsa 10 ve 40'tan 1040 çıkar. Hesap için sayı olarak toplaması gerekir."
        kod={`
"10" + "40"                  // ✗ "1040"
Number("10") + Number("40")  // ✓ 50

setUrunler([...urunler,
  { id: Date.now(), ad, fiyat: Number(fiyat) }]);

let toplam = 0;
for (const u of urunler) {
  toplam += u.fiyat;
}
        `}
        dene={[
          "Çay 10 ve Tost 40 ekle: toplam 50 olmalı.",
          "UrunEkle.jsx'te Number(fiyat) yerine fiyat yaz ve tekrar dene.",
        ]}
        sonuc="Input'tan gelen değer her zaman metindir, type=&quot;number&quot; olsa bile."
      >
        <UrunEkle />
      </Ornek>

      <Sorular liste={[
        { soru: "Input'a yazıyorsun ama hiçbir harf görünmüyor. Neden?", cevap: "value verilmiş ama onChange yazılmamış ya da state'i güncellemiyor (1. örnek)." },
        { soru: "Kaydet'e basınca sayfa bir an beyazlayıp her şey sıfırlanıyor. Ne eksik?", cevap: "handleSubmit'in ilk satırında e.preventDefault() eksik (2. örnek)." },
        { soru: "Neden butona onClick değil de forma onSubmit yazıyoruz?", cevap: "onSubmit hem butona tıklanınca hem Enter'a basılınca çalışır." },
      ]} />

      <p className="sonraki">Sonraki proje: 08_useeffect_ve_api</p>
    </div>
  );
}

export default App;
