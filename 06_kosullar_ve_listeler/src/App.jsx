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

// Konuyu ekranda anlatan parçalar (ders/ klasörü sadece sayfanın görünümü içindir)
import Vestiyer from "./ders/Vestiyer.jsx";
import Yazim from "./ders/Yazim.jsx";
import Ornek from "./ders/Ornek.jsx";
import Sorular from "./ders/Sorular.jsx";
import "./ders/ders.css";

// Basit liste örneği için veri. Component'in dışında tanımlandı çünkü hiç değişmiyor
// (her çizimde yeniden oluşturmaya gerek yok, state olmasına da gerek yok).
const meyveler = ["Elma", "Armut", "Kiraz"];

function App() {
  return (
    <div className="sayfa ders">
      <header className="sayfa-basligi">
        <small>Proje 6</small>
        <h1>Koşullar ve listeler</h1>
        <p>Duruma göre farklı içerik göstermek ve dizileri ekrana basmak.</p>
      </header>

      <section className="konu">
        <h2>Bir listeyi ekrana nasıl dizeriz?</h2>
        <p>
          Tiyatronun vestiyerini düşün. Her mont için bir askı hazırlanır (<strong>map</strong>), istenirse sadece
          siyahlara bakılır (<strong>filter</strong>), her montun bir numarası vardır (<strong>key</strong>),
          mont yoksa “askı boş” denir (<strong>koşul</strong>).
        </p>
        <p>Butonları dene, alttaki kodun ve montların nasıl değiştiğine bak:</p>
        <Vestiyer />
      </section>

      <section className="konu">
        <h2>Nasıl yazılır?</h2>
        <p>JSX'in içine if ve for yazılamaz. Yerlerine şunlar kullanılır:</p>
        <Yazim
          kod={'{acik ? <Acik /> : <Kapali />}\n{sayi > 0 && <Bildirim />}\n{montlar.map(m => <li key={m.no}>{m.sahibi}</li>)}'}
          parcalar={[
            { ad: "? <Acik /> : <Kapali />", aciklama: "İkisinden biri mutlaka görünür: AÇIK ya da KAPALI tabelası." },
            { ad: "sayi > 0 &&", aciklama: "Doğruysa görünür, değilse hiçbir şey görünmez." },
            { ad: "map", aciklama: "Dizinin her elemanı için bir parça hazırlar." },
            { ad: "key={m.no}", aciklama: "Her satırın kendi numarası. Liste değişince React satırları karıştırmaz." },
          ]}
        />
      </section>

      <Ornek
        no="1"
        baslik="Koşullu gösterim"
        dosya="GirisDurumu.jsx"
        hayattan="Kapıdaki tabela ya AÇIK ya KAPALI yazar. “Unutulan eşya var” notu ise varsa asılır, yoksa hiç asılmaz."
        kod={`
{girisYapti ? <h3>Hoş geldiniz</h3>
            : <p>Lütfen giriş yapın.</p>}

{sayi && <p>...</p>}
// ✗ sayi 0 iken ekrana "0" yazılır

{sayi > 0 && <p>...</p>}
// ✓ sayi 0 iken hiçbir şey yazılmaz
        `}
        dene={[
          "Giriş Yap'a bas: hem yazı hem butonun adı değişir.",
          "Bildirim gönder'e bas: yeşil rozet ilk bildirimle ortaya çıkar.",
        ]}
        sonuc="İkisinden biri gerekiyorsa ? : kullan. Ya var ya yoksa && kullan."
      >
        <GirisDurumu />
      </Ornek>

      <Ornek
        no="2"
        baslik="Basit liste: map"
        dosya="App.jsx"
        hayattan="Görevli elindeki isim listesine bakar ve her isim için bir askı hazırlar."
        kod={`
const meyveler = ["Elma", "Armut", "Kiraz"];

<ul>
  {meyveler.map(meyve => (
    <li key={meyve}>{meyve}</li>
  ))}
</ul>
        `}
        dene={[
          "App.jsx'teki meyveler dizisine \"Muz\" ekle ve kaydet.",
          "Listeye dokunmadın ama yeni satır geldi.",
        ]}
        sonuc="Dizi değişince liste de değişir, <li> satırlarını elle yazmazsın."
      >
        <ul>
          {/* map: ["Elma", "Armut", "Kiraz"] → [<li>Elma</li>, <li>Armut</li>, <li>Kiraz</li>]
              Meyve adları benzersiz olduğu için key olarak adın kendisi kullanılabilir. */}
          {meyveler.map(meyve => (
            <li key={meyve}>{meyve}</li>
          ))}
        </ul>
      </Ornek>

      <Ornek
        no="3"
        baslik="Tablo, koşul ve filtre bir arada"
        dosya="NotTablosu.jsx"
        hayattan="“Sadece siyah montlar” denince ikinci bir vestiyer kurulmaz. Aynı askılara bakılır, siyahlar gösterilir."
        kod={`
const [sadeceGecenler, ...] = useState(false);

// gösterilecek liste state değil, hesaplanıyor
const gosterilecek = sadeceGecenler
  ? ogrenciler.filter(o => o.not >= 50)
  : ogrenciler;

{gosterilecek.map(o => (
  <tr key={o.id}>...</tr>  // ✓ key en dışta
))}
        `}
        dene={[
          "Sadece geçenleri göster'e bas: iki satır kaybolur.",
          "Tekrar bas: silinmediklerini gör, sadece gizlenmişlerdi.",
        ]}
        sonuc="State'te listenin ikinci kopyasını değil, sadece isteği tut: “sadece geçenler mi?”"
      >
        <NotTablosu />
      </Ornek>

      <Ornek
        cozum
        no="✓"
        baslik="Alıştırma çözümü: kategoriye göre filtre"
        dosya="UrunFiltresi.jsx"
        hayattan="Görevliye “şapkalar” dersin. Uygun olanları gösterir, hiç yoksa boş boş bakmaz, “yok” der."
        kod={`
const gosterilecek = secili === "Tümü"
  ? urunler
  : urunler.filter(u => u.kategori === secili);

{gosterilecek.length === 0
  ? <p>Ürün bulunamadı.</p>
  : gosterilecek.map(u => ...)}
        `}
        dene={[
          "Kırtasiye ve Elektronik'e bas.",
          "Giyim'e bas: ürün olmadığı için mesaj görünür.",
          "Butonların da bir diziden map ile üretildiğini kodda bul.",
        ]}
        sonuc="Listeyi göstermeden önce “boşsa ne yazacak?” diye sor."
      >
        <UrunFiltresi />
      </Ornek>

      <Sorular liste={[
        { soru: "Sepet boşken ekranda tek başına bir 0 görünüyor. Sebebi ne olabilir?", cevap: "{sepet.length && ...} yazılmıştır. {sepet.length > 0 && ...} yaz (1. örnek)." },
        { soru: "key={index} neden sorun çıkarabilir?", cevap: "Sıra numarasıdır. Baştaki eleman silinince herkesin sırası değişir ve React satırları karıştırabilir. key={urun.id} kullan." },
        { soru: "Filtrelenmiş liste için ayrı bir state gerekir mi?", cevap: "Hayır. Asıl listeden her çizimde filter ile hesaplanır (3. örnek)." },
      ]} />

      <p className="sonraki">Sonraki proje: 07_formlar</p>
    </div>
  );
}

export default App;
