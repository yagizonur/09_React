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

function App() {
  return (
    // Provider'lar en dışta. İçlerindeki HER component context'e ulaşabilir.
    <TemaProvider>
      <SepetProvider>
        <div className="sayfa">
          <header className="sayfa-basligi">
            <small>Proje 11</small>
            <h1>Context API ve useReducer</h1>
            <p>Sepeti props taşımadan her component'e ulaştırmak ve tüm kuralları tek yerde toplamak.</p>
          </header>

          <UstBar />

          <section className="ornek">
            <h2>1. Vitrin: useContext ile sepete ekle</h2>
            <div><Vitrin /></div>
          </section>

          <section className="ornek">
            <h2>2. Sepet: useReducer ile artır, azalt, sil</h2>
            <div><SepetPaneli /></div>
          </section>

          <section className="ornek cozum">
            <h2>Alıştırma çözümü: Reducer'a kupon kodu eklemek</h2>
            <div><KuponFormu /></div>
          </section>

          <p className="sonraki">Sonraki proje: 12_react_ve_dotnet_api</p>
        </div>
      </SepetProvider>
    </TemaProvider>
  );
}

export default App;
