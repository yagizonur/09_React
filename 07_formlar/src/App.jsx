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

function App() {
  return (
    <div className="sayfa">
      <header className="sayfa-basligi">
        <small>Proje 7</small>
        <h1>Formlar</h1>
        <p>Form alanlarını state ile yönetmek ve formu göndermek.</p>
      </header>

      <section className="ornek">
        <h2>1. Controlled input</h2>
        <div><IsimKutusu /></div>
      </section>

      <section className="ornek">
        <h2>2. Form gönderme ve listeye ekleme</h2>
        <div><KayitFormu /></div>
      </section>

      <section className="ornek cozum">
        <h2>Alıştırma çözümü: Ürün ekleme formu</h2>
        <div><UrunEkle /></div>
      </section>

      <p className="sonraki">Sonraki proje: 08_useeffect_ve_api</p>
    </div>
  );
}

export default App;
