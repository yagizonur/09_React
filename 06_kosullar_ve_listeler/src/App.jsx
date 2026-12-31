/**
 * PROJE 6 — Koşullar ve listeler
 *
 * ═══════════════════════════════════════════════════════════════════
 *  GERÇEK HAYATTAN: TİYATRO VESTİYERİ
 * ═══════════════════════════════════════════════════════════════════
 *  Montunu bırakırsın, sana bir numara verilir. Görevli montları askıya dizer.
 *
 *    "Yer varsa al, yoksa 'Dolu' yazısını göster"  → koşul  (ternary, &&)
 *    Her mont için bir askı hazırlamak             → map
 *    Sadece siyah montlara bakmak                  → filter
 *    Montun numarası                               → key
 *
 * ═══════════════════════════════════════════════════════════════════
 *  KOŞUL: if yerine ternary ve &&
 * ═══════════════════════════════════════════════════════════════════
 *  JSX'teki { } içine if ve for yazılamaz (Proje 2). Yerine şunları kullanırız:
 *    kosul ? <A /> : <B />     → ikisinden BİRİ mutlaka gösterilir
 *    kosul && <A />            → doğruysa A, yanlışsa HİÇBİR ŞEY
 *
 *    && TUZAĞI: Soldaki değer 0 ise ekrana "0" yazılır. (Nedeni: GirisDurumu.jsx)
 *      {liste.length && <p>...</p>}       ✗
 *      {liste.length > 0 && <p>...</p>}   ✓
 *
 *    return'den ÖNCE normal if kullanılabilir. Buna "erken return" denir:
 *      if (liste.length === 0) return <p>Liste boş</p>;
 *
 * ═══════════════════════════════════════════════════════════════════
 *  LİSTE: for yerine map
 * ═══════════════════════════════════════════════════════════════════
 *    {dizi.map(eleman => <li key={eleman.id}>{eleman.ad}</li>)}
 *  Her eleman için bir <li> hazırlanır, React hepsini sırayla ekrana basar.
 *
 * ═══════════════════════════════════════════════════════════════════
 *  key NEDEN ŞART?
 * ═══════════════════════════════════════════════════════════════════
 *  Numara olmasaydı görevli montları "soldan üçüncü" diye hatırlamak zorunda kalırdı.
 *  Baştaki mont alınınca herkes bir kayar ve sana başkasının montu gelirdi.
 *  Numara varsa sıra değişse de herkes kendi montunu alır.
 *
 *  React da liste değişince "bu satır az önceki hangi satırdı?" diye sorar; cevabı key'dir.
 *    ✓ key={urun.id}      her elemanın kendi numarası
 *    ~ key={meyve}        aynı değer iki kez yoksa olur
 *    ~ key={index}        "soldan üçüncü" demektir; liste değişiyorsa sorun çıkarır
 *    ✗ Math.random()      her çizimde numarayı değiştirmek demektir
 *
 *  Unutulursa konsolda "Each child in a list should have a unique key prop" uyarısı çıkar.
 *
 * C# BENZETMESİ
 *   map ≈ LINQ Select · filter ≈ Where · key ≈ veritabanındaki primary key
 */

import GirisDurumu from "./components/GirisDurumu.jsx";
import NotTablosu from "./components/NotTablosu.jsx";
import UrunFiltresi from "./components/UrunFiltresi.jsx";

// Basit liste örneği için veri. Component'in dışında tanımlandı çünkü hiç değişmiyor
// (her çizimde yeniden oluşturmaya gerek yok, state olmasına da gerek yok).
const meyveler = ["Elma", "Armut", "Kiraz"];

function App() {
  return (
    <div className="sayfa">
      <header className="sayfa-basligi">
        <small>Proje 6</small>
        <h1>Koşullar ve listeler</h1>
        <p>Duruma göre farklı içerik göstermek ve dizileri ekrana basmak.</p>
      </header>

      <section className="ornek">
        <h2>1. Koşullu gösterim</h2>
        <div><GirisDurumu /></div>
      </section>

      <section className="ornek">
        <h2>2. Basit liste: map</h2>
        <div>
          <ul>
            {/* map: ["Elma", "Armut", "Kiraz"] → [<li>Elma</li>, <li>Armut</li>, <li>Kiraz</li>]
                Meyve adları benzersiz olduğu için key olarak adın kendisi kullanılabilir. */}
            {meyveler.map(meyve => (
              <li key={meyve}>{meyve}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ornek">
        <h2>3. Nesne listesi + koşul + filtre</h2>
        <div><NotTablosu /></div>
      </section>

      <section className="ornek cozum">
        <h2>Alıştırma çözümü: Kategoriye göre ürün filtresi</h2>
        <div><UrunFiltresi /></div>
      </section>

      <p className="sonraki">Sonraki proje: 07_formlar</p>
    </div>
  );
}

export default App;
