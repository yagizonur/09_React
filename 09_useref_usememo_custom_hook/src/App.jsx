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

function App() {
  return (
    <div className="sayfa">
      <header className="sayfa-basligi">
        <small>Proje 9</small>
        <h1>useRef, useMemo ve Custom Hook</h1>
        <p>Değeri hatırla ama yeniden çizme, ağır hesabı önbelleğe al, ortak kodu kendi hook'una çıkar.</p>
      </header>

      <section className="ornek">
        <h2>1. useRef ile DOM elemanına erişmek</h2>
        <div><OdakKutusu /></div>
      </section>

      <section className="ornek">
        <h2>2. useRef ile değer saklamak: Kronometre</h2>
        <div><Kronometre /></div>
      </section>

      <section className="ornek">
        <h2>3. useMemo: Ağır hesabı tekrar yapma</h2>
        <div><AgirListe /></div>
      </section>

      <section className="ornek">
        <h2>4. Custom hook: useLocalStorage</h2>
        <div><NotDefteri /></div>
      </section>

      <section className="ornek">
        <h2>5. Custom hook: useFetch</h2>
        <div><KullaniciKartlari /></div>
      </section>

      <section className="ornek cozum">
        <h2>Alıştırma çözümü: useDebounce ile canlı arama</h2>
        <div><CanliArama /></div>
      </section>

      <p className="sonraki">Sonraki proje: 10_react_router</p>
    </div>
  );
}

export default App;
