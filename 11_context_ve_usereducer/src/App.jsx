/**
 * PROJE 11 — Context API ve useReducer (global state)
 *
 * ═══════════════════════════════════════════════════════════════════
 *  PROBLEM 1: PROP DRILLING (props'u kat kat aşağı taşımak)
 * ═══════════════════════════════════════════════════════════════════
 *  Bir e-ticaret sitesinde sepet bilgisi birçok yerde lazım:
 *    • Üst menüdeki sepet ikonu (kaç ürün var?)
 *    • Ürün kartındaki "Sepete ekle" butonu
 *    • Sepet sayfası
 *  State'i hepsinin ortak atası olan App'te tutarsak (Proje 4'teki "state'i yukarı taşı"):
 *
 *    App (sepet burada)
 *     └─ Sayfa          sepet={sepet}  ← kullanmıyor, sadece aşağı iletiyor
 *         └─ Vitrin     sepet={sepet}  ← kullanmıyor, sadece aşağı iletiyor
 *             └─ UrunKarti  onEkle={...}  ← nihayet kullanan
 *
 *  Aradaki component'ler sırf taşıyıcı oldu. Biri değişirse zincir kopar. Buna "prop drilling" denir.
 *
 *  ÇÖZÜM: Context
 *    1) const SepetContext = createContext();             → bir "yayın kanalı" oluştur
 *    2) <SepetContext.Provider value={...}>               → üstte yayını başlat
 *    3) const sepet = useContext(SepetContext);           → İSTEYEN HER component doğrudan dinler
 *  Aradaki component'lerin hiçbir şey bilmesine gerek kalmaz.
 *
 * ═══════════════════════════════════════════════════════════════════
 *  PROBLEM 2: KARMAŞIK STATE GÜNCELLEMELERİ
 * ═══════════════════════════════════════════════════════════════════
 *  Sepette 5 farklı işlem var: ekle, artır, azalt, sil, temizle. Hepsini useState ile
 *  farklı farklı fonksiyonlarda yazarsak mantık her yere dağılır.
 *
 *  ÇÖZÜM: useReducer
 *    const [state, dispatch] = useReducer(reducer, baslangic);
 *    dispatch({ type: "EKLE", urun })      → "şu olay oldu" diye haber ver
 *    reducer(state, action) → yeniState    → TÜM kurallar tek bir fonksiyonda
 *
 *  Reducer SAF (pure) bir fonksiyondur: aynı girdiye hep aynı çıktıyı verir,
 *  state'i DEĞİŞTİRMEZ, yenisini döndürür (Proje 4'teki "kopyala-değiştir" kuralı).
 *
 * C# BENZETMESİ
 *   Context Provider     ≈ DI Container'a servis kaydetmek (builder.Services.AddScoped<ICartService>)
 *   useContext           ≈ constructor'da servisi enjekte almak
 *   reducer + dispatch   ≈ switch(komut.Tip) ile çalışan tek bir "işlem merkezi" metodu
 *   action nesnesi       ≈ Command / DTO
 *
 * NE ZAMAN CONTEXT?
 *   ✓ Birçok sayfanın ihtiyaç duyduğu veriler: giriş yapan kullanıcı, sepet, tema, dil
 *   ✗ Sadece bir-iki component'in kullandığı veriler → normal props yeterli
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
