/**
 * PROJE 9 — useRef, useMemo ve Custom Hook
 *
 * ═══════════════════════════════════════════════════════════════════
 *  PROBLEM 1: "BU DEĞERİ HATIRLA AMA EKRANI YENİDEN ÇİZME"
 * ═══════════════════════════════════════════════════════════════════
 *  useState ile tuttuğumuz her değer değişince component yeniden çizilir (Proje 4).
 *  Ama bazen bir değeri sadece HATIRLAMAK isteriz, ekranda göstermeyiz:
 *    • setInterval'in döndürdüğü zamanlayıcı numarası (durdurmak için lazım)
 *    • Bir input kutusunun kendisi (ona odaklanmak için lazım)
 *  Bunları normal "let" değişkende tutarsak her çizimde sıfırlanır.
 *  State'te tutarsak boşuna yeniden çizim olur.
 *
 *  ÇÖZÜM: useRef
 *    const kutu = useRef(null);
 *    kutu.current            → içindeki değer. Okunur, yazılır.
 *    kutu.current = 5        → değişir AMA yeniden çizim OLMAZ.
 *    <input ref={kutu} />    → React, input'un DOM elemanını kutu.current'a koyar.
 *
 * ═══════════════════════════════════════════════════════════════════
 *  PROBLEM 2: "AĞIR HESABI HER ÇİZİMDE TEKRAR YAPMA"
 * ═══════════════════════════════════════════════════════════════════
 *  Component her çizimde baştan çalışır. İçinde 20.000 elemanlı bir listeyi filtreleyen
 *  ağır bir hesap varsa, alakasız bir state (ör. tema rengi) değişse bile hesap tekrar yapılır.
 *
 *  ÇÖZÜM: useMemo
 *    const sonuc = useMemo(() => agirHesap(liste, arama), [liste, arama]);
 *  "Sadece liste veya arama değişirse yeniden hesapla, yoksa bir önceki sonucu ver."
 *  DİKKAT: Her şeyi useMemo'ya sarmayın. Sadece gerçekten yavaş olan hesaplarda kullanın.
 *
 * ═══════════════════════════════════════════════════════════════════
 *  PROBLEM 3: AYNI KODU HER COMPONENT'TE TEKRAR YAZMAK
 * ═══════════════════════════════════════════════════════════════════
 *  Proje 8'de veri çekmek için "3 state + 1 useEffect" kalıbını öğrendik. 10 farklı sayfa
 *  veri çekiyorsa bu kalıbı 10 kez kopyalarız. Kopyalanan kod = 10 yerde düzeltilecek hata.
 *
 *  ÇÖZÜM: Custom Hook (kendi hook'umuz)
 *    • Adı "use" ile başlayan normal bir fonksiyondur: useFetch, useLocalStorage...
 *    • İçinde useState, useEffect gibi hook'ları kullanabilir.
 *    • hooks/ klasörüne bakın: useLocalStorage.js ve useFetch.js
 *
 * C# BENZETMESİ
 *   useRef        ≈ sınıfın private alanı (field): değeri kalır ama ekranı tetiklemez
 *   useMemo       ≈ Lazy<T> / önbellek (cache)
 *   Custom hook   ≈ ortak kodu bir yardımcı (helper) metoda / servise çıkarmak
 *
 * HOOK KURALLARI (unutulursa garip hatalar çıkar)
 *   1. Hook'lar sadece component'in veya başka bir hook'un EN ÜST seviyesinde çağrılır.
 *      if içinde, döngü içinde, normal bir fonksiyon içinde ÇAĞRILMAZ.
 *   2. Kendi hook'unuzun adı mutlaka "use" ile başlamalı.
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
