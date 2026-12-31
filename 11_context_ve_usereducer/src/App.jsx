/**
 * PROJE 11 — Context API ve useReducer (global state)
 *
 * ═══════════════════════════════════════════════════════════════════
 *  GERÇEK HAYATTAN: BANKA ŞUBESİ
 * ═══════════════════════════════════════════════════════════════════
 *  Döviz kuru duvardaki ekranda yazar; merak eden başını kaldırıp bakar.       → Context
 *  Paranı kendin kasadan almazsın; gişeye fiş verirsin, memur kurallara
 *  bakar ve işlemi yapar.                                                      → useReducer
 *
 *    Duvardaki ekran         → Context.Provider (herkese yayın)
 *    Ekrana bakmak           → useContext
 *    Gişeye verilen fiş      → action:  { type: "EKLE", urun }
 *    Fişi vermek             → dispatch
 *    Kuralları bilen memur   → reducer
 *    Hesabın son hali        → state
 *
 * ═══════════════════════════════════════════════════════════════════
 *  PROBLEM 1: PROP DRILLING → ÇÖZÜM: CONTEXT
 * ═══════════════════════════════════════════════════════════════════
 *  Duvarda ekran olmasaydı kur bilgisi elden ele, kulaktan kulağa taşınırdı:
 *
 *    App (sepet burada)
 *     └─ Sayfa          sepet={sepet}  ← kullanmıyor, sadece iletiyor
 *         └─ Vitrin     sepet={sepet}  ← kullanmıyor, sadece iletiyor
 *             └─ UrunKarti  sepet={sepet}  ← sonunda kullanan
 *
 *  Buna "prop drilling" denir. Context ile isteyen component bilgiyi doğrudan alır:
 *    1) const SepetContext = createContext();       → ekranı satın al
 *    2) <SepetContext.Provider value={...}>         → ekrana bilgiyi yaz
 *    3) const sepet = useContext(SepetContext);     → ekrana bak
 *
 * ═══════════════════════════════════════════════════════════════════
 *  PROBLEM 2: DAĞINIK KURALLAR → ÇÖZÜM: useReducer
 * ═══════════════════════════════════════════════════════════════════
 *  Her component sepeti kendisi değiştirseydi "adet 0 olunca ürünü çıkar" gibi kurallar
 *  birçok dosyaya dağılırdı. Component'ler sadece fiş verir, kuralları reducer uygular:
 *
 *    const [state, dispatch] = useReducer(reducer, baslangic);
 *    dispatch({ type: "EKLE", urun })     → fişi ver
 *    reducer(state, action) → yeniState   → memur yeni durumu hesaplar, React ekranı yeniden çizer
 *
 *  Memur keyfine göre davranmaz: aynı fişe hep aynı sonucu verir (içinde API isteği, tarih, rastgele
 *  sayı olmaz) ve eski state'i karalamaz, yenisini yazar (Proje 4). Buna SAF (pure) fonksiyon denir.
 *
 * C# BENZETMESİ
 *   Provider ≈ servisi DI Container'a kaydetmek · useContext ≈ onu constructor'dan almak
 *   reducer ≈ switch(komut.Tip) içeren tek bir metot
 *
 * NE ZAMAN CONTEXT?
 *   ✓ Birçok yerin ihtiyaç duyduğu bilgi: giriş yapan kullanıcı, sepet, tema, dil
 *   ✗ Sadece bir-iki component'in kullandığı bilgi → props yeterli
 */

import { TemaProvider } from "./context/TemaContext.jsx";
import { SepetProvider } from "./context/SepetContext.jsx";
import UstBar from "./components/UstBar.jsx";
import Vitrin from "./components/Vitrin.jsx";
import SepetPaneli from "./components/SepetPaneli.jsx";
import KuponFormu from "./components/KuponFormu.jsx";

// Konuyu ekranda anlatan parçalar (ders/ klasörü sadece sayfanın görünümü içindir)
import DuvarEkrani from "./ders/DuvarEkrani.jsx";
import GiseFisi from "./ders/GiseFisi.jsx";
import Yazim from "./ders/Yazim.jsx";
import Ornek from "./ders/Ornek.jsx";
import Sorular from "./ders/Sorular.jsx";
import "./ders/ders.css";

function App() {
  return (
    // Provider'lar en dışta. İçlerindeki HER component context'e ulaşabilir.
    <TemaProvider>
      <SepetProvider>
        <div className="sayfa ders">
          <header className="sayfa-basligi">
            <small>Proje 11</small>
            <h1>Context API ve useReducer</h1>
            <p>Sepeti props taşımadan her component'e ulaştırmak ve tüm kuralları tek yerde toplamak.</p>
          </header>

          <UstBar />

          <section className="konu">
            <h2>Context: duvardaki ekran</h2>
            <p>
              Bankada döviz kuru kulaktan kulağa taşınmaz, duvardaki ekrana yazılır. Merak eden başını kaldırıp bakar.
              <strong> Context</strong> bu ekrandır.
            </p>
            <DuvarEkrani />
          </section>

          <section className="konu">
            <h2>useReducer: gişedeki memur</h2>
            <p>
              Paranı kasadan kendin almazsın; fiş verirsin, kuralları bilen memur işlemi yapar.
              Sepeti değiştirmek isteyen component de sadece fiş verir, kuralları <strong>reducer</strong> uygular.
            </p>
            <GiseFisi />
          </section>

          <section className="konu">
            <h2>Nasıl yazılır?</h2>
            <p>İkisi genellikle birlikte kullanılır:</p>
            <Yazim
              kod={'const [state, dispatch] = useReducer(sepetReducer, BASLANGIC);\n\n<SepetContext.Provider value={deger}>\n\nconst ctx = useContext(SepetContext);'}
              parcalar={[
                { ad: "dispatch", aciklama: "Fişi vermek: “şunu yap” demek." },
                { ad: "sepetReducer", aciklama: "Memur: bütün kuralların bulunduğu fonksiyon." },
                { ad: "Provider", aciklama: "Bilgiyi ekrana yazmak. İçindeki herkes görür." },
                { ad: "useContext", aciklama: "Başını kaldırıp ekrana bakmak." },
              ]}
            />
          </section>

          <Ornek
            genis
            no="1"
            baslik="useContext ile sepete ekle"
            dosya="Vitrin.jsx"
            hayattan="Herkes fişini gişeye kendisi verir. “Benimkini de öne uzatır mısın?” diye aradakileri uğraştırmaz."
            kod={`
// Vitrin sepetle ilgili hiçbir şey bilmez
<UrunKarti urun={u} />

// UrunKarti ihtiyacını kendisi alır ✓
const { ekle, kalemler } = useSepet();

<button onClick={() => ekle(urun)}>
            `}
            dene={[
              "Bir ürünü sepete ekle.",
              "Yukarıdaki çubuğa bak: adet ve tutar orada da değişti.",
              "App.jsx'te <UstBar /> satırını bul: tek bir prop bile yok.",
            ]}
            sonuc="Bilgiyi kullanan alır, aradaki component'ler taşımaz."
          >
            <Vitrin />
          </Ornek>

          <Ornek
            genis
            no="2"
            baslik="useReducer ile artır, azalt, sil"
            dosya="SepetPaneli.jsx, sepetReducer.js"
            hayattan="“100 TL çekmek istiyorum” dersin. Bakiye yeter mi, limit aşıldı mı, buna memur karar verir."
            kod={`
case "AZALT":
  return {
    ...state,
    kalemler: state.kalemler
      .map(k => k.id === action.id
        ? { ...k, adet: k.adet - 1 } : k)
      .filter(k => k.adet > 0),
  };  // ✓ yeni sepet, 0 olan çıkar

state.kalemler.push(...)  // ✗ eskisini bozma
            `}
            dene={[
              "Sepet boşsa önce 1. örnekten ürün ekle.",
              "Bir ürünü − ile 0'a indir: satır kendiliğinden kaybolur.",
              "Sayfayı yenile (F5): sepet localStorage'dan geri gelir.",
            ]}
            sonuc="Butonlar ne istendiğini söyler, nasıl yapılacağını yalnızca reducer bilir."
          >
            <SepetPaneli />
          </Ornek>

          <Ornek
            cozum
            no="✓"
            baslik="Alıştırma çözümü: kupon kodu"
            dosya="KuponFormu.jsx"
            hayattan="Banka yeni bir işlem türü çıkardı. Müşterilere kural öğretilmez; memura yeni bir kural eklenir."
            kod={`
// reducer'a yeni bir kural eklendi
case "KUPON": {
  const kod = action.kod.trim().toUpperCase();
  return {
    ...state,
    kupon: KUPONLAR[kod]
      ? { kod, oran: KUPONLAR[kod] } : null,
  };
}
            `}
            dene={[
              "Sepette ürün varken INDIRIM10 yaz: toplam her yerde birden düşer.",
              "Kafandan bir kod yaz: “Geçersiz kupon” görünür.",
            ]}
            sonuc="Kurallar tek yerde olduğu için yeni özellik eklerken eski ekranlara neredeyse dokunulmadı."
          >
            <KuponFormu />
          </Ornek>

          <Sorular liste={[
            { soru: "Bir bilgiyi sadece iki component kullanıyor. Context gerekir mi?", cevap: "Hayır, props yeterli. Context; kullanıcı, sepet, tema gibi birçok yerin ihtiyaç duyduğu bilgiler içindir." },
            { soru: "“useSepet, <SepetProvider> içinde kullanılmalı” hatası ne anlatıyor?", cevap: "Component, Provider'ın dışında kalmış. Ekran sadece şubenin içinden görünür." },
            { soru: "Reducer'ın içinde API isteği atılabilir mi?", cevap: "Atılmamalı. Reducer aynı fişe hep aynı sonucu vermeli. İstek component'te veya useEffect'te atılır." },
          ]} />

          <p className="sonraki">Sonraki proje: 12_react_ve_dotnet_api</p>
        </div>
      </SepetProvider>
    </TemaProvider>
  );
}

export default App;
