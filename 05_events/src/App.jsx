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

// Konuyu ekranda anlatan parçalar (ders/ klasörü sadece sayfanın görünümü içindir)
import ZilBagla from "./ders/ZilBagla.jsx";
import Yazim from "./ders/Yazim.jsx";
import Ornek from "./ders/Ornek.jsx";
import Sorular from "./ders/Sorular.jsx";
import "./ders/ders.css";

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
    <div className="sayfa ders">
      <header className="sayfa-basligi">
        <small>Proje 5</small>
        <h1>Olaylar (events)</h1>
        <p>Tıklama ve yazma gibi kullanıcı eylemlerine tepki vermek.</p>
      </header>

      <section className="konu">
        <h2>Olay nedir?</h2>
        <p>
          Kapı zilini takarken “basılınca çal” diye bağlarsın. Zil o an çalmaz, biri basınca çalar.
          React'te zile basılmasına <strong>olay</strong> (event), bağlantıya da <strong>onClick</strong> denir.
        </p>
        <p>Zili iki şekilde de bağlayıp farkı gör. Aradaki tek fark bir çift parantez:</p>
        <ZilBagla />
      </section>

      <section className="konu">
        <h2>Nasıl yazılır?</h2>
        <p>Parantez “şimdi çalıştır” demektir. Bu yüzden olaylara fonksiyonun adı parantezsiz verilir.</p>
        <Yazim
          kod={'<button onClick={selamVer}>\n<button onClick={() => sec("Pizza")}>'}
          parcalar={[
            { ad: "onClick", aciklama: "Hangi olay? Tıklanınca. Yazılınca olsaydı onChange olurdu." },
            { ad: "{selamVer}", aciklama: "Basılınca çalışacak fonksiyon. Parantez yok." },
            { ad: '() => sec("Pizza")', aciklama: "Bilgi göndermek gerekiyorsa: “basılınca şunu yap” diye sarılır." },
          ]}
        />
      </section>

      <Ornek
        no="1"
        baslik="onClick ve bilgi göndermek"
        dosya="Butonlar.jsx"
        hayattan="Tek dairelik evin zilinde bilgi gerekmez. Apartman zilinde ise her düğme başka daireyi çalar: “hangisi?” bilgisi vardır."
        kod={`
<button onClick={selamVer}>     // ✓
<button onClick={() => sec("Pizza")}>  // ✓

<button onClick={sec("Pizza")}>
// ✗ kimse basmadan, sayfa çizilirken çalışır
        `}
        dene={[
          "Selam Ver'e bas: bir uyarı penceresi açılır.",
          "Pizza ve Makarna'ya bas: aynı fonksiyon, farklı bilgi.",
        ]}
        sonuc="Bilgi yoksa sadece adını yaz, bilgi varsa () => ile sar."
      >
        <Butonlar />
      </Ornek>

      <Ornek
        no="2"
        baslik="onChange ve event nesnesi (e)"
        dosya="YaziKutusu.jsx"
        hayattan="Görüntülü zil sadece “çaldı” demez, kapıdakini de gösterir. e de ne yazıldığını getirir."
        kod={`
function yazildi(e) {
  setYazi(e.target.value);
}

<input onChange={yazildi} />

// e.target        → yazılan kutu
// e.target.value  → kutudaki metin
        `}
        dene={[
          "Kutuya yavaş yavaş yaz.",
          "Her tuşta alttaki yazı ve karakter sayısı değişir.",
        ]}
        sonuc="onChange her tuşta çalışır, yazılan metin e.target.value içindedir."
      >
        <YaziKutusu />
      </Ornek>

      <Ornek
        no="3"
        baslik="Alttan üste haber vermek"
        dosya="SilButonu.jsx"
        hayattan="Zile basan kişi kapıyı açamaz, sadece “geldim” der. Kapıyı ev sahibi açar."
        kod={`
// App (ev sahibi): karar burada
<SilButonu onSil={handleSil} />

// SilButonu (zil): sadece haber verir
function SilButonu({ onSil }) {
  return <button onClick={onSil}>Sil</button>
}
        `}
        dene={[
          "Sil butonuna bas.",
          "Mesaj App'te duruyor. Buton onu değiştirmedi, App'e haber verdi.",
        ]}
        sonuc="Veri props ile aşağı iner, haber fonksiyonla yukarı çıkar."
      >
        {/* handleSil fonksiyonunun KENDİSİNİ gönderiyoruz (parantez yok!).
            handleSil() yazsaydık sayfa açılır açılmaz çalışırdı. */}
        <SilButonu onSil={handleSil} />
        <p>{mesaj}</p>
      </Ornek>

      <Ornek
        cozum
        no="✓"
        baslik="Alıştırma çözümü: karanlık mod"
        dosya="KaranlikMod.jsx"
        hayattan="Kapının yanındaki ışık düğmesi. Tek düğmeyle duvar, masa, halı birlikte kararır."
        kod={`
const [karanlik, setKaranlik] = useState(false);

<div style={{
  background: karanlik ? "#0f172a" : "white",
  color: karanlik ? "white" : "black",
}}>

<button onClick={() => setKaranlik(!karanlik)}>
        `}
        dene={[
          "Butona bas: arka plan, yazı ve buton metni birlikte değişir.",
          "Kodda kaç state olduğunu say.",
        ]}
        sonuc="Tek bilgi (karanlik) yeter, renkler ondan hesaplanır."
      >
        <KaranlikMod />
      </Ornek>

      <Sorular liste={[
        { soru: "Sayfa açılır açılmaz bir uyarı penceresi çıkıyor, kimse butona basmadı. Neye bakarsın?", cevap: "onClick={selamVer()} yazılmış olabilir. Parantezi kaldır: onClick={selamVer}." },
        { soru: "Input'a yazılan metni nasıl okursun?", cevap: "onChange'e verdiğin fonksiyonda e.target.value ile (2. örnek)." },
        { soru: "SilButonu listeyi kendisi silemiyor. Ne yapmalı?", cevap: "Üstten gelen onSil fonksiyonunu çağırmalı. Silme işini listeyi tutan üst component yapar (3. örnek)." },
      ]} />

      <p className="sonraki">Sonraki proje: 06_kosullar_ve_listeler</p>
    </div>
  );
}

export default App;
