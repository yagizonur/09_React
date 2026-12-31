/**
 * PROJE 5 — Olaylar (events)
 *
 * ═══════════════════════════════════════════════════════════════════
 *  GERÇEK HAYATTAN: KAPI ZİLİ
 * ═══════════════════════════════════════════════════════════════════
 *  Zili takarken "basılınca çal" diye bağlarsın. Zil o an çalmaz, biri basınca çalar.
 *
 *    Zile basılması        → olay (event): tıklamak, yazmak, formu göndermek...
 *    Zilin bağlantısı      → onClick={tiklandi}
 *    Zil çalınca yapılan   → tiklandi fonksiyonu
 *    Kapıda kim var?       → event nesnesi (e)
 *
 * ═══════════════════════════════════════════════════════════════════
 *  EN ÖNEMLİ KURAL: FONKSİYONU VER, ÇAĞIRMA
 * ═══════════════════════════════════════════════════════════════════
 *    onClick={tiklandi}      ✓  zili bağladın; basılınca çalacak
 *    onClick={tiklandi()}    ✗  zili takarken çaldın; basan yok ama ses çıktı!
 *
 *  Parantez "şimdi çalıştır" demektir. Yanlış yazımda fonksiyon SAYFA ÇİZİLİRKEN çalışır.
 *  İçinde state değişiyorsa sonsuz döngü oluşur: çizim → state → çizim → state...
 *  ("Too many re-renders" hatası)
 *
 *  Parametre gerekiyorsa arrow function ile sar:
 *    onClick={() => sec("Pizza")}   → "basılınca şunu yap: sec('Pizza')"
 *
 *  Olay adları camelCase yazılır: onclick değil onClick, onchange değil onChange.
 *
 * ═══════════════════════════════════════════════════════════════════
 *  EVENT NESNESİ (e): KAPIDA KİM VAR?
 * ═══════════════════════════════════════════════════════════════════
 *  Görüntülü zil gibi: React, fonksiyonu çağırırken olayın bilgisini de verir.
 *    e.target            → olayın olduğu eleman (input, buton...)
 *    e.target.value      → input'a yazılan metin
 *    e.preventDefault()  → tarayıcının kendiliğinden yapacağı işi durdurur (Proje 7)
 *
 * ═══════════════════════════════════════════════════════════════════
 *  ALTTAN ÜSTE HABER VERMEK
 * ═══════════════════════════════════════════════════════════════════
 *  Kapıdaki kişi içeri kendisi giremez; zile basar, kapıyı açıp açmamaya ev sahibi karar verir.
 *  Alt component de üstün state'ini değiştiremez; üstün verdiği fonksiyonu çağırır (SilButonu.jsx).
 *
 *  Gelenek: prop adı "on" ile (onSil), üstteki fonksiyon "handle" ile başlar (handleSil).
 *
 * C# BENZETMESİ
 *   onClick={tiklandi} ≈ button.Click += Tiklandi;    e ≈ EventArgs    e.target ≈ sender
 */

import { useState } from "react";
import Butonlar from "./components/Butonlar.jsx";
import YaziKutusu from "./components/YaziKutusu.jsx";
import SilButonu from "./components/SilButonu.jsx";
import KaranlikMod from "./components/KaranlikMod.jsx";

function App() {
  // 3. örnek için: SilButonu'na basılınca bu mesaj değişecek.
  // State App'te duruyor; SilButonu sadece "bana basıldı" diye haber veriyor.
  const [mesaj, setMesaj] = useState("Henüz silinmedi.");

  // Bu fonksiyonu SilButonu'na props olarak göndereceğiz.
  // SilButonu bunu çağırdığında App'in state'i değişir, App yeniden çizilir.
  function handleSil() {
    setMesaj("Silindi! (SilButonu, App'e haber verdi)");
  }

  return (
    <div className="sayfa">
      <header className="sayfa-basligi">
        <small>Proje 5</small>
        <h1>Olaylar (events)</h1>
        <p>Tıklama ve yazma gibi kullanıcı eylemlerine tepki vermek.</p>
      </header>

      <section className="ornek">
        <h2>1. onClick ve parametre geçmek</h2>
        <div><Butonlar /></div>
      </section>

      <section className="ornek">
        <h2>2. onChange ve event nesnesi</h2>
        <div><YaziKutusu /></div>
      </section>

      <section className="ornek">
        <h2>3. Fonksiyonu props ile göndermek</h2>
        <div>
          {/* handleSil fonksiyonunun KENDİSİNİ gönderiyoruz (parantez yok!).
              handleSil() yazsaydık sayfa açılır açılmaz çalışırdı. */}
          <SilButonu onSil={handleSil} />
          <p>{mesaj}</p>
        </div>
      </section>

      <section className="ornek cozum">
        <h2>Alıştırma çözümü: Karanlık mod</h2>
        <div><KaranlikMod /></div>
      </section>

      <p className="sonraki">Sonraki proje: 06_kosullar_ve_listeler</p>
    </div>
  );
}

export default App;
