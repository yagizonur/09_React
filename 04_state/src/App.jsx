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

import YanlisSayac from "./components/YanlisSayac.jsx";
import Sayac from "./components/Sayac.jsx";
import AnlikDeger from "./components/AnlikDeger.jsx";
import UcKezArtir from "./components/UcKezArtir.jsx";
import AcKapa from "./components/AcKapa.jsx";
import MeyveListesi from "./components/MeyveListesi.jsx";
import NesneState from "./components/NesneState.jsx";
import BegeniButonu from "./components/BegeniButonu.jsx";

function App() {
  return (
    <div className="sayfa">
      <header className="sayfa-basligi">
        <small>Proje 4</small>
        <h1>State (useState)</h1>
        <p>Değişen veriyi tutmak ve değişince ekranı otomatik güncellemek.</p>
      </header>

      <section className="ornek">
        <h2>1. Neden normal değişken yetmiyor? (F12 ile konsolu aç)</h2>
        <div><YanlisSayac /></div>
      </section>

      <section className="ornek">
        <h2>2. useState ile sayaç (4 adımlık döngü)</h2>
        <div><Sayac /></div>
      </section>

      <section className="ornek">
        <h2>3. set hemen değiştirmez: state bir anlık görüntüdür</h2>
        <div><AnlikDeger /></div>
      </section>

      <section className="ornek">
        <h2>4. Önceki değere göre güncelleme</h2>
        <div><UcKezArtir /></div>
      </section>

      <section className="ornek">
        <h2>5. true / false state: göster ve gizle</h2>
        <div><AcKapa /></div>
      </section>

      <section className="ornek">
        <h2>6. Dizi state'i: ekle ve sil</h2>
        <div><MeyveListesi /></div>
      </section>

      <section className="ornek">
        <h2>7. Nesne state'i: kopyalayarak güncelle</h2>
        <div><NesneState /></div>
      </section>

      <section className="ornek cozum">
        <h2>Alıştırma çözümü: Beğeni butonu</h2>
        <div><BegeniButonu /></div>
      </section>

      <p className="sonraki">Sonraki proje: 05_events</p>
    </div>
  );
}

export default App;
