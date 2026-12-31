/**
 * PROJE 9 — useRef, useMemo ve Custom Hook
 *
 * ═══════════════════════════════════════════════════════════════════
 *  GERÇEK HAYATTAN: MUHASEBE BÜROSU
 * ═══════════════════════════════════════════════════════════════════
 *    Duvardaki pano            → state         değişince herkes dönüp bakar (ekran yenilenir)
 *    Cebindeki not kâğıdı      → useRef        değişir ama kimse fark etmez
 *    Hesabı bitmiş dosya       → useMemo       rakamlar değişmediyse yeniden hesaplanmaz
 *    Bürodaki hazır form       → custom hook   her müşteri için baştan yazılmaz
 *
 * ═══════════════════════════════════════════════════════════════════
 *  1) useRef: HATIRLA AMA EKRANI YENİDEN ÇİZME
 * ═══════════════════════════════════════════════════════════════════
 *  Zamanlayıcı numarası gibi bazı bilgiler ekranda görünmez, sadece hatırlanması gerekir.
 *    let     → her çizimde sıfırlanır                      ✗
 *    state   → hatırlar ama ekranı boşuna yeniden çizdirir ✗
 *    ref     → hatırlar, çizim olmaz                       ✓
 *
 *    const kutu = useRef(null);
 *    kutu.current = 5;       → değer ".current" içinde durur
 *    <input ref={kutu} />    → React, sayfadaki gerçek input'u kutu.current'a koyar
 *
 * ═══════════════════════════════════════════════════════════════════
 *  2) useMemo: AYNI HESABI TEKRAR YAPMA
 * ═══════════════════════════════════════════════════════════════════
 *  Component her çizimde baştan çalışır, içindeki ağır hesap da. Alakasız bir şey
 *  (ör. tema rengi) değişse bile! useMemo sonucu saklar:
 *
 *    const sonuc = useMemo(() => agirHesap(liste, arama), [liste, arama]);
 *    → "liste veya arama değişirse hesapla, yoksa dosyadaki sonucu ver"
 *
 *  Her şeyi useMemo'ya sarmayın; 2 + 2 için dosya açılmaz. Sadece gerçekten yavaş hesaplarda kullanın.
 *
 * ═══════════════════════════════════════════════════════════════════
 *  3) CUSTOM HOOK: ORTAK KODU BİR KEZ YAZ
 * ═══════════════════════════════════════════════════════════════════
 *  Proje 8'deki "3 state + 1 useEffect" kalıbını 10 sayfada kopyalarsak, bir hatayı 10 yerde düzeltiriz.
 *  Bunun yerine adı "use" ile başlayan bir fonksiyona koyarız: hooks/ klasörüne bakın.
 *
 * C# BENZETMESİ
 *   useRef ≈ private alan (field) · useMemo ≈ Lazy<T> / önbellek · custom hook ≈ helper metot / servis
 *
 * HOOK KURALLARI
 *   1. Hook'lar component'in (veya başka bir hook'un) EN ÜST seviyesinde çağrılır;
 *      if, döngü veya iç fonksiyon içinde ÇAĞRILMAZ. React onları sırasıyla tanır (Proje 4).
 *   2. Kendi hook'unuzun adı mutlaka "use" ile başlamalı. ESLint 1. kuralı bu isme bakarak denetler.
 */

import OdakKutusu from "./components/OdakKutusu.jsx";
import Kronometre from "./components/Kronometre.jsx";
import AgirListe from "./components/AgirListe.jsx";
import NotDefteri from "./components/NotDefteri.jsx";
import KullaniciKartlari from "./components/KullaniciKartlari.jsx";
import CanliArama from "./components/CanliArama.jsx";

// Konuyu ekranda anlatan parçalar (ders/ klasörü sadece sayfanın görünümü içindir)
import PanoVeCep from "./ders/PanoVeCep.jsx";
import Yazim from "./ders/Yazim.jsx";
import Ornek from "./ders/Ornek.jsx";
import Sorular from "./ders/Sorular.jsx";
import "./ders/ders.css";

function App() {
  return (
    <div className="sayfa ders">
      <header className="sayfa-basligi">
        <small>Proje 9</small>
        <h1>useRef, useMemo ve Custom Hook</h1>
        <p>Değeri hatırla ama yeniden çizme, ağır hesabı sakla, ortak kodu kendi hook'una çıkar.</p>
      </header>

      <section className="konu">
        <h2>State mi, ref mi?</h2>
        <p>
          Bir muhasebe bürosu düşün. Duvardaki <strong>pano</strong> değişince herkes dönüp bakar: bu state'tir.
          Cebindeki <strong>not kâğıdına</strong> yazdığını ise kimse fark etmez: bu da ref'tir.
          İkisi de hatırlar, ama yalnızca pano ekranı yeniletir.
        </p>
        <PanoVeCep />
      </section>

      <section className="konu">
        <h2>Bu derste üç araç var</h2>
        <p>Her biri büroda başka bir işi çözer:</p>
        <Yazim
          kod={'const kutu = useRef(null);\nconst sonuc = useMemo(() => agirHesap(arama), [arama]);\nconst { veri, hata } = useFetch(adres);'}
          parcalar={[
            { ad: "useRef", aciklama: "Cepteki not kâğıdı. Hatırlar, ekranı yenilemez." },
            { ad: "useMemo", aciklama: "Dosyalanmış hesap. Rakamlar değişmediyse yeniden hesaplanmaz." },
            { ad: "useFetch", aciklama: "Hazır form (custom hook). Bizim yazdığımız, her yerde kullanılan kod." },
          ]}
        />
      </section>

      <Ornek
        no="1"
        baslik="useRef ile sayfadaki elemana ulaşmak"
        dosya="OdakKutusu.jsx"
        hayattan="Muhasebeci kâğıda bir dahili numara yazar. Gerekince bütün binayı aramaz, doğrudan o kişiyi arar."
        kod={`
const kutuRef = useRef(null);    // boş kâğıt

<input ref={kutuRef} />          // numarayı yaz

kutuRef.current.focus();         // ✓ ara
        `}
        dene={[
          "Kutuya odaklan'a bas: imleç kutunun içine girer.",
          "Bir şey yaz, sonra Temizle ve odaklan'a bas.",
        ]}
        sonuc="Odaklanmak, kaydırmak, video oynatmak gibi işler için elemanın kendisine ref ile ulaşılır."
      >
        <OdakKutusu />
      </Ornek>

      <Ornek
        no="2"
        baslik="useRef ile değer saklamak: kronometre"
        dosya="Kronometre.jsx"
        hayattan="Sayacı başlatınca bir fiş alırsın. Süreyi herkes panoda görür, fiş numarası ise sadece durdururken lazımdır."
        kod={`
const [saniye, setSaniye] = useState(0); // ekran
const zamanlayiciRef = useRef(null);     // cep

zamanlayiciRef.current = setInterval(
  () => setSaniye(s => s + 1), 1000);

clearInterval(zamanlayiciRef.current);   // ✓ durdur
        `}
        dene={[
          "Başlat, birkaç saniye bekle, Durdur.",
          "Kodda hangi değerin state, hangisinin ref olduğunu bul.",
        ]}
        sonuc="Ekranda görünüyorsa state, sadece hatırlanacaksa ref."
      >
        <Kronometre />
      </Ornek>

      <Ornek
        no="3"
        baslik="useMemo: ağır hesabı tekrar yapma"
        dosya="AgirListe.jsx"
        hayattan="Yıllık hesap dosyalandı. Büronun duvarı boyandı diye baştan yapılmaz; rakamlar aynıysa dosyaya bakılır."
        kod={`
const sonuc = yavasFiltrele(URUNLER, arama);
// ✗ tema değişse bile yeniden hesaplar

const sonuc = useMemo(
  () => yavasFiltrele(URUNLER, arama),
  [arama]
);
// ✓ sadece arama değişince hesaplar
        `}
        dene={[
          "useMemo kutusunu kapat, Temayı değiştir'e art arda bas: tepki gecikir.",
          "Kutuyu aç, tekrar bas: renk hemen değişir.",
          "Konsolda “Filtre hesaplandı” yazısını izle.",
        ]}
        sonuc="Sadece gerçekten yavaş hesaplarda kullan. 2 + 2 için dosya açılmaz."
      >
        <AgirListe />
      </Ornek>

      <Ornek
        no="4"
        baslik="Custom hook: useLocalStorage"
        dosya="useLocalStorage.js"
        hayattan="Pano akşam silinir, çekmecedeki dosya sabah yerindedir. Bu hook panoya yazılanı çekmeceye de koyar."
        kod={`
useState([])                   // ✗ F5 ile silinir

useLocalStorage("notlar", [])  // ✓ F5 ile kalır

const [notlar, setNotlar] =
  useLocalStorage("notlar", []);
        `}
        dene={[
          "Bir not ekle ve sayfayı yenile (F5): not yerinde durur.",
          "F12 → Application → Local Storage'da “notlar” kaydını bul.",
        ]}
        sonuc="Kullanımı useState ile aynı, kaydetme işi hook'un içinde gizli."
      >
        <NotDefteri />
      </Ornek>

      <Ornek
        no="5"
        baslik="Custom hook: useFetch"
        dosya="useFetch.js"
        hayattan="Her müşteri için baştan dilekçe yazılmaz. Hazır form alınır, sadece boşluk doldurulur: adres."
        kod={`
// Proje 8: 3 state + 1 useEffect, her sayfada

// Şimdi: tek satır ✓
const { veri, yukleniyor, hata } =
  useFetch("https://.../users/" + id);
        `}
        dene={[
          "Kullanıcılar arasında geç: adres değişince yeni istek kendiliğinden gider.",
          "KullaniciKartlari.jsx'i Proje 8'deki KullaniciListesi.jsx ile karşılaştır.",
        ]}
        sonuc="Aynı kodu ikinci kez kopyalıyorsan, onu “use” ile başlayan bir fonksiyona taşı."
      >
        <KullaniciKartlari />
      </Ornek>

      <Ornek
        cozum
        no="✓"
        baslik="Alıştırma çözümü: useDebounce ile canlı arama"
        dosya="CanliArama.jsx"
        hayattan="Müşteri “Le... Lean... Leanne” derken muhasebeci her hecede arşive koşmaz. Söz bitince bir kez gider."
        kod={`
const [arama, setArama] = useState("");

// yazma durduktan 500 ms sonra değişir
const gecikmeli = useDebounce(arama, 500);

// ✓ her harfte değil, bir kez istek gider
const { veri } = useFetch(adres + gecikmeli);
        `}
        dene={[
          "Hızlıca “Leanne” yaz: “Aranan” kısmı sen durunca değişir.",
          "F12 → Network'te kaç istek gittiğine bak.",
        ]}
        sonuc="Küçük hook'lar birleşir: birinin sonucu diğerinin girdisi olur."
      >
        <CanliArama />
      </Ornek>

      <Sorular liste={[
        { soru: "ref.current değerini değiştirdin ama ekranda eski değer duruyor. Neden?", cevap: "Ref ekranı yeniletmez. Değer ekranda görünecekse state kullan." },
        { soru: "Her hesabı useMemo'ya sarmak iyi fikir mi?", cevap: "Hayır. Saklamanın da bir bedeli var. Sadece gerçekten yavaş hesaplarda kullan (3. örnek)." },
        { soru: "Kendi hook'unun adını “veriGetir” koyabilir misin?", cevap: "Adı “use” ile başlamalı (useVeriGetir). ESLint hook kurallarını bu isme bakarak denetler." },
      ]} />

      <p className="sonraki">Sonraki proje: 10_react_router</p>
    </div>
  );
}

export default App;
