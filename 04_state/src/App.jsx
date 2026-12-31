/**
 * PROJE 4 — State (useState)
 *
 * ═══════════════════════════════════════════════════════════════════
 *  GERÇEK HAYATTAN: MAÇ SKOR TABELASI
 * ═══════════════════════════════════════════════════════════════════
 *  Gol olunca kimse tabelaya tırmanıp rakamı eliyle değiştirmez.
 *  Masadaki görevliye "skor 1 oldu" denir; görevli kaydeder, tabela yenilenir.
 *
 *    Tabeladaki skor       → state      (zamanla değişen bilgi)
 *    Masadaki görevli      → React      (bilgiyi saklar, ekranı yeniler)
 *    Görevliye haber vermek → setSayi(1) (değiştirmenin tek yolu)
 *    Tabela                → ekran
 *
 *  Yani React'te ekranı DEĞİL, state'i değiştirirsin. Ekranı React günceller.
 *  Bu dersteki bütün örneklerde aynı tabelayı kullanacağız.
 *
 *  Benzetmenin eksik yanı: gerçek tabelada sadece rakam değişir. React ise component
 *  fonksiyonunu BAŞTAN çalıştırır. Buna "çizim" (render) diyoruz. (Sayac.jsx)
 *
 * ═══════════════════════════════════════════════════════════════════
 *  YAZIMI
 * ═══════════════════════════════════════════════════════════════════
 *    import { useState } from "react";
 *    const [sayi, setSayi] = useState(0);
 *
 *    sayi      → şu anki değer (okumak için)
 *    setSayi   → değeri değiştirmek için
 *    0         → başlangıç değeri (maç 0 ile başlar)
 *
 * ═══════════════════════════════════════════════════════════════════
 *  5 ALTIN KURAL
 * ═══════════════════════════════════════════════════════════════════
 *  1. State'i sadece set fonksiyonuyla değiştir.   sayi = 5  ✗    setSayi(5)  ✓
 *  2. Yeni değer hemen değil, bir sonraki çizimde gelir.              (AnlikDeger.jsx)
 *  3. Yeni değer eskisine dayanıyorsa fonksiyon ver:
 *     setSayi(onceki => onceki + 1)                                   (UcKezArtir.jsx)
 *  4. Diziyi ve nesneyi değiştirme, KOPYALA.       (MeyveListesi.jsx, NesneState.jsx)
 *  5. useState'i component'in EN ÜSTÜNDE çağır; if veya döngü içine koyma.
 *     (React state'leri isimleriyle değil SIRASIYLA tanır; biri atlanırsa değerler karışır.)
 *
 * ═══════════════════════════════════════════════════════════════════
 *  PROPS MU, STATE Mİ, NORMAL DEĞİŞKEN Mİ?
 * ═══════════════════════════════════════════════════════════════════
 *    Dışarıdan geliyor, burada değişmiyor      → props         (takımın adı)
 *    Zamanla değişiyor ve ekranda etkisi var   → state         (skor)
 *    Hiç değişmiyor                            → normal const  (oyuncu sayısı: 11)
 *    Başka bilgiden hesaplanabiliyor           → hesapla       (kim önde? skordan belli)
 */

// Dersin örnekleri (asıl konu bu dosyalarda)
import YanlisSayac from "./components/YanlisSayac.jsx";
import Sayac from "./components/Sayac.jsx";
import AnlikDeger from "./components/AnlikDeger.jsx";
import UcKezArtir from "./components/UcKezArtir.jsx";
import AcKapa from "./components/AcKapa.jsx";
import MeyveListesi from "./components/MeyveListesi.jsx";
import NesneState from "./components/NesneState.jsx";
import BegeniButonu from "./components/BegeniButonu.jsx";

// Konuyu ekranda anlatan parçalar (ders/ klasörü sadece sayfanın görünümü içindir)
import SkorTabelasi from "./ders/SkorTabelasi.jsx";
import Yazim from "./ders/Yazim.jsx";
import Ornek from "./ders/Ornek.jsx";
import Sorular from "./ders/Sorular.jsx";
import "./ders/ders.css";

function App() {
  return (
    <div className="sayfa ders">
      <header className="sayfa-basligi">
        <small>Proje 4</small>
        <h1>State (useState)</h1>
        <p>Değişen bilgiyi saklamak ve değişince ekranı kendiliğinden yenilemek.</p>
      </header>

      <section className="konu">
        <h2>State nedir?</h2>
        <p>
          State, bir component'in <strong>zamanla değişen</strong> bilgisidir. Bir maçın skor tabelasını düşün:
          gol olunca kimse tabelaya tırmanıp rakamı eliyle değiştirmez. Masadaki görevliye haber verilir,
          tabela yenilenir. React'te görevli React'tir, tabela da ekran.
        </p>
        <p>Butona basıp bir golün tabelaya nasıl ulaştığını adım adım izle:</p>
        <SkorTabelasi />
      </section>

      <section className="konu">
        <h2>Nasıl yazılır?</h2>
        <p>Tek satırda üç parça var. Renklere bakarak eşleştir:</p>
        <Yazim
          kod="const [sayi, setSayi] = useState(0);"
          parcalar={[
            { ad: "sayi", aciklama: "Şu anki değer. Tabelada yazan skor." },
            { ad: "setSayi", aciklama: "Değiştirmenin tek yolu. Görevliye haber vermek." },
            { ad: "0", aciklama: "Başlangıç değeri. Sadece maç başlarken kullanılır." },
          ]}
        />
      </section>

      <Ornek
        no="1"
        baslik="Normal değişken neden yetmiyor?"
        dosya="YanlisSayac.jsx"
        hayattan="Bir seyirci golleri kendi kâğıdına yazıyor. Görevliye haber vermediği için tabelada hâlâ 0 var."
        kod={`
let sayi = 0;

function artir() {
  sayi++;            // ✗ React'in haberi yok
  console.log(sayi); // 1, 2, 3...
}
        `}
        dene={[
          "F12'ye basıp Console sekmesini aç.",
          "Butona birkaç kez bas.",
          "Konsolda sayı artıyor, butonda ise hep 0 yazıyor.",
        ]}
        sonuc="Değişkeni değiştirmek ekranı yenilemez. Ekran ancak state değişince yenilenir."
      >
        <YanlisSayac />
      </Ornek>

      <Ornek
        no="2"
        baslik="useState ile çalışan sayaç"
        dosya="Sayac.jsx"
        hayattan="Bu kez gol görevliye bildiriliyor. Görevli skoru defterinde saklıyor ve tabelayı yeniliyor."
        kod={`
const [sayi, setSayi] = useState(0);

<p>{sayi}</p>
<button onClick={() => setSayi(sayi + 1)}>
  Artır
</button>            // ✓ ekran yenilenir
        `}
        dene={[
          "Artır ve Azalt butonlarına bas.",
          "Sayı ekranda hemen değişiyor.",
          "Konsola bak: her basışta component baştan çalışıyor.",
        ]}
        sonuc="Component her seferinde baştan çalışır ama React değeri sakladığı için sayı sıfırlanmaz."
      >
        <Sayac />
      </Ornek>

      <Ornek
        no="3"
        baslik="Yeni değer hemen gelmez"
        dosya="AnlikDeger.jsx"
        hayattan="Golden önce tabelanın fotoğrafını çektin. Gol olsa da elindeki fotoğrafta eski skor yazar; yenisi için yeni fotoğraf gerekir."
        kod={`
// sayi = 0 iken
setSayi(sayi + 1);
console.log(sayi);   // ✗ hâlâ 0

const yeni = sayi + 1;
setSayi(yeni);
console.log(yeni);   // ✓ 1
        `}
        dene={[
          "Artır butonuna bir kez bas.",
          "Üstteki sayı ile alttaki mesajı karşılaştır.",
          "Mesaj eski değeri söylüyor, çünkü eski çizimde yazıldı.",
        ]}
        sonuc="setSayi değeri o anda değiştirmez, bir sonraki çizim için yeni değer ister."
      >
        <AnlikDeger />
      </Ornek>

      <Ornek
        no="4"
        baslik="Önceki değere göre güncellemek"
        dosya="UcKezArtir.jsx"
        hayattan="Görevliye üç kez “skoru 1 yap” dersen sonuç 1 olur. Üç kez “skoru 1 artır” dersen 3 olur."
        kod={`
// "1 yap" (üç kez)
setSayi(sayi + 1);
setSayi(sayi + 1);
setSayi(sayi + 1);   // ✗ sonuç: 1

// "1 artır" (üç kez)
setSayi(o => o + 1);
setSayi(o => o + 1);
setSayi(o => o + 1); // ✓ sonuç: 3
        `}
        dene={[
          "Önce “yanlış yol” butonuna bas: sayı 1 artar.",
          "Sıfırla.",
          "“Doğru yol” butonuna bas: sayı 3 artar.",
        ]}
        sonuc="Yeni değer eskisine bağlıysa fonksiyon ver: setSayi(onceki => onceki + 1)"
      >
        <UcKezArtir />
      </Ornek>

      <Ornek
        no="5"
        baslik="Aç / kapa: true ve false"
        dosya="AcKapa.jsx"
        hayattan="Tabelanın ışık düğmesi. İki durumu var; her basışta tersine döner."
        kod={`
const [acik, setAcik] = useState(false);

<button onClick={() => setAcik(!acik)}>
  {acik ? "Gizle" : "Göster"}
</button>

{acik && <p>Merhaba!</p>}
        `}
        dene={[
          "Butona bas: paragraf görünür, buton yazısı değişir.",
          "Tekrar bas: ikisi de eski haline döner.",
        ]}
        sonuc="Paragrafı sen gizlemiyorsun. “Açık mı?” bilgisini değiştiriyorsun, ekran buna uyuyor."
      >
        <AcKapa />
      </Ornek>

      <Ornek
        no="6"
        baslik="Liste tutmak: diziyi kopyala"
        dosya="MeyveListesi.jsx"
        hayattan="Görevli kâğıdı satır satır okumaz, “yeni kâğıt verildi mi?” diye bakar. Eski kâğıda gizlice eklenen ismi fark etmez."
        kod={`
liste.push("kiraz");
setListe(liste);                // ✗ aynı dizi

setListe([...liste, "kiraz"]);  // ✓ yeni dizi

// silmek de yeni dizi oluşturur
setListe(liste.filter(m => m !== "elma"));
        `}
        dene={[
          "Kiraz ekle: liste uzar.",
          "Elmaları sil: elma listeden çıkar.",
          "Başa dön ile ilk listeyi geri getir.",
        ]}
        sonuc="State'teki diziyi değiştirme. Değişmiş yeni bir kopyasını ver."
      >
        <MeyveListesi />
      </Ornek>

      <Ornek
        no="7"
        baslik="Nesne tutmak: önce kopyala, sonra değiştir"
        dosya="NesneState.jsx"
        hayattan="Oyuncunun bilgi kartı yenileniyor. Yeni karta bütün bilgiler geçirilir, sadece yaş farklı yazılır."
        kod={`
setKisi({ yas: 33 });
// ✗ ad ve şehir kaybolur

setKisi({ ...kisi, yas: 33 });
// ✓ önce hepsini kopyala, sonra yaşı yaz
        `}
        dene={[
          "Yaş + 1 butonuna bas: sadece yaş değişir.",
          "İstanbul'a taşın: ad ve yaş yerinde durur.",
        ]}
        sonuc="...kisi yazmayı unutursan diğer bilgiler silinir."
      >
        <NesneState />
      </Ornek>

      <Ornek
        cozum
        no="✓"
        baslik="Alıştırma çözümü: beğeni butonu"
        dosya="BegeniButonu.jsx"
        hayattan="Skor yazıyorsa kimin önde olduğunu söyleyecek ikinci bir görevli gerekmez. Skora bakan anlar."
        kod={`
const [begeni, setBegeni] = useState(0);

// renk state değil, sayıdan hesaplanıyor
style={{
  color: begeni > 10 ? "red" : "black"
}}
        `}
        dene={[
          "Butona 11 kez bas.",
          "Sayı 10'u geçince yazı kırmızı olur.",
        ]}
        sonuc="Başka bir bilgiden hesaplanabilen şeyi ayrıca state'te tutma."
      >
        <BegeniButonu />
      </Ornek>

      <Sorular liste={[
        { soru: 'sayi = 5 iken setSayi(sayi + 1) çağrıldı. Hemen alt satırdaki console.log(sayi) ne yazar?', cevap: '5 yazar. Yeni değer bir sonraki çizimde gelir (3. örnek).' },
        { soru: 'liste.push("muz") yazdın, ekran değişmedi. Neden?', cevap: 'Aynı diziyi değiştirdin, React bunu fark etmez. setListe([...liste, "muz"]) yazmalısın (6. örnek).' },
        { soru: "Sepetteki ürünler state'te duruyor. Toplam tutar için de state gerekir mi?", cevap: 'Hayır. Toplam, ürünlerden hesaplanır (alıştırma çözümündeki renk gibi).' },
      ]} />

      <p className="sonraki">Sonraki proje: 05_events</p>
    </div>
  );
}

export default App;
