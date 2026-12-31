/**
 * PROJE 3 — Props
 *
 * ═══════════════════════════════════════════════════════════════════
 *  GERÇEK HAYATTAN: KAHVECİDE BARDAĞA YAZILAN İSİM
 * ═══════════════════════════════════════════════════════════════════
 *  Kahveci her müşteri için yeni bir bardak tasarlamaz. Bardak hep aynıdır;
 *  üzerine yazılan değişir: "Fatih, büyük boy", "Onur, küçük boy".
 *
 *    Bardak                → component   (bir kez tasarlanır)
 *    Üzerine yazılanlar    → props       (her kullanımda farklı)
 *    Yazan kasiyer         → üst component (App)
 *
 *  Proje 2'deki Kartvizit'in üzerinde hep aynı isim basılıydı. Şimdi ismi dışarıdan yazacağız.
 *
 * ═══════════════════════════════════════════════════════════════════
 *  KODDA
 * ═══════════════════════════════════════════════════════════════════
 *  GÖNDERMEK (üst component'te) — HTML attribute gibi yazılır:
 *    <UrunKarti ad="Kalem" fiyat={10} stokta={true} />
 *      Metin           → tırnakla:  ad="Kalem"
 *      Diğer her şey   → { } ile:   fiyat={10}  stokta={true}  liste={[1, 2]}
 *      (fiyat="10" yazarsan sayı değil METİN gider: "10" + 5 = "105" olur!)
 *
 *  ALMAK (alt component'te) — hepsi tek bir nesne içinde gelir:
 *    function UrunKarti(props)            → props.ad, props.fiyat
 *    function UrunKarti({ ad, fiyat })    → nesneyi baştan parçalayarak, STANDART yol
 *
 * ═══════════════════════════════════════════════════════════════════
 *  EN ÖNEMLİ KURAL: PROPS SADECE OKUNUR
 * ═══════════════════════════════════════════════════════════════════
 *  Barista bardaktaki ismi okur ama silip değiştirmez. İsim yanlışsa kasiyer düzeltir.
 *  Alt component de props'u DEĞİŞTİREMEZ; veri yukarıdan aşağı, TEK YÖNDE akar.
 *  Zamanla değişmesi gereken değer STATE'te tutulur (Proje 4).
 *
 * C# BENZETMESİ
 *   <UrunKarti ad="Kalem" fiyat={10} />  ≈  new UrunKarti(ad: "Kalem", fiyat: 10)
 *   Props her zaman İSİMLE gönderilir; yazılış sırası önemli değildir.
 */

import Selamla from "./components/Selamla";
import UrunKarti from "./components/UrunKarti";
import Kutu from "./components/Kutu";
import OgrenciKarti from "./components/OgrenciKarti";

// Konuyu ekranda anlatan parçalar (ders/ klasörü sadece sayfanın görünümü içindir)
import BardakYaz from "./ders/BardakYaz.jsx";
import Yazim from "./ders/Yazim.jsx";
import Ornek from "./ders/Ornek.jsx";
import Sorular from "./ders/Sorular.jsx";
import "./ders/ders.css";

function App(){
  return(

    <div className="sayfa ders">
      <header className="sayfa-basligi">
        <small>Proje 3</small>
        <h1>Props</h1>
        <p>Üst component'ten alt component'e veri göndermek.</p>
      </header>

      <section className="konu">
        <h2>Props nedir?</h2>
        <p>
          Kahveci her müşteri için yeni bardak tasarlamaz. Bardak hep aynıdır, <strong>üzerine yazılan</strong> değişir.
          React'te bardak component'tir, üzerine yazılanlar da props.
        </p>
        <BardakYaz />
      </section>

      <section className="konu">
        <h2>Nasıl yazılır?</h2>
        <p>Üst component gönderir, alt component süslü parantezle alır:</p>
        <Yazim
          kod={'<UrunKarti ad="Kalem" fiyat={10} />\n\nfunction UrunKarti({ ad, fiyat }) { ... }'}
          parcalar={[
            { ad: 'ad="Kalem"', aciklama: "Metin tırnakla gönderilir." },
            { ad: "fiyat={10}", aciklama: "Sayı, true/false, liste gibi her şey { } ile gönderilir." },
            { ad: "{ ad, fiyat }", aciklama: "Alt component gelenleri adıyla alır. Sadece okur, değiştirmez." },
          ]}
        />
      </section>

      <Ornek
        no="1"
        baslik="Aynı component, farklı veri"
        dosya="Selamla.jsx"
        hayattan="Aynı bardak, üzerinde farklı isimler. Boy yazılmamışsa barista sormaz, orta boy kabul eder."
        kod={`
<Selamla isim="Fatih" yas={21} />
<Selamla isim="Ercan" yas={49} />
<Selamla isim="Onur" />   // yas yok

// yas gelmezse 18 kabul edilir
function Selamla({ isim, yas = 18 }) {
  return <p>Merhaba {isim}, {yas} ...</p>;
}
        `}
        dene={[
          "Onur'un yaşı gönderilmedi ama 18 yazıyor. Nereden geldiğini kodda bul.",
          "App.jsx'e kendi adınla bir <Selamla /> ekle.",
        ]}
        sonuc="Kod bir kez yazıldı, sonuç gönderilen veriye göre değişti."
      >
        {/*
        Aynı bardak, üzerinde farklı isimler: Selamla her seferinde farklı props ile çağrılıyor.
        Kod bir kez yazıldı; ekrana çıkan sonuç gönderilen veriye göre değişiyor.
        */}
        <Selamla isim="Fatih" yas={21} />
        <Selamla isim="Ercan" yas={49} />

        {/* yas gönderilmedi -> Selamla içindeki varsayılan değer(18) kullanılır. */}
        <Selamla isim="Onur" />
      </Ornek>

      <Ornek
        no="2"
        baslik="Farklı türde props: metin, sayı, true/false"
        dosya="UrunKarti.jsx"
        hayattan="Bardaktaki “sütsüz” kutucuğu. İşaretliyse barista farklı davranır. stokta da rozetin rengini değiştirir."
        kod={`
<UrunKarti fiyat="10" />   // ✗ metin gider
// "10" + 5 = "105"

<UrunKarti fiyat={10} />   // ✓ sayı gider
// 10 + 5 = 15

<UrunKarti
  ad="Defter" fiyat={40} stokta={false} />
        `}
        dene={[
          "Kartlardaki rozetlere bak: rengi stokta bilgisi belirliyor.",
          "App.jsx'te Defter için stokta={true} yaz: rozet yeşile döner.",
        ]}
        sonuc="Metin tırnakla, geri kalan her şey süslü parantezle gönderilir."
      >
        {/* izgara: kartları yan yana dizen ortak CSS sınıfı(index.css) */}
        <div className="izgara">
          <UrunKarti ad="Kalem" fiyat={10} stokta={true}/>
          <UrunKarti ad="Defter" fiyat={40} stokta={false}/>
          <UrunKarti ad="Silgi" fiyat={5} stokta={true}/>
        </div>
      </Ornek>

      <Ornek
        no="3"
        baslik="children: bardağın içine konan"
        dosya="Kutu.jsx"
        hayattan="İsim bardağın üzerine yazılır, kahve içine konur. Bardak içinde ne olduğunu bilmez, sadece taşır."
        kod={`
<Kutu baslik="Duyuru">
  <p>Yarın ders yok.</p>  // ← children
</Kutu>

function Kutu({ baslik, children }) {
  return (
    <div className="kart">
      <h3>{baslik}</h3>
      {children}
    </div>
  );
}
        `}
        dene={[
          "İki kutunun çerçevesi aynı, içi farklı.",
          "App.jsx'te Duyuru kutusunun içine bir <button> ekle.",
        ]}
        sonuc="Açılış ve kapanış etiketi arasına yazılan her şey children adıyla gelir."
      >
        {/* Kutu ile </Kutu> arasında yazılan her şey Kutu'ya "children" adlı özel prop olarak gider.
        Kutu içeriğin ne olduğunu bilmez; çerçeveyi çizer, içine ne verildiyse onu koyar. */}
        <Kutu baslik="Duyuru">
          <p>Yarın ders yok.</p>
        </Kutu>
        <Kutu baslik="Hatırlatma">
          <p>Ödev teslimi Cuma günü</p>
          <button>Tamam</button>
        </Kutu>
      </Ornek>

      <Ornek
        cozum
        no="✓"
        baslik="Alıştırma çözümü: OgrenciKarti (4 kez)"
        dosya="OgrenciKarti.jsx"
        hayattan="Dört müşteri, dört aynı bardak, dört farklı isim."
        kod={`
function OgrenciKarti({ ad, numara, bolum }) {
  return (
    <div className="kart">
      <h3>{ad}</h3>
      <p>No: {numara}</p>
      <span className="rozet">{bolum}</span>
    </div>
  );
}
        `}
        dene={[
          "Proje 2'deki Kartvizit ile karşılaştır: orada bilgi component'in içindeydi.",
          "App.jsx'e beşinci bir öğrenci ekle.",
        ]}
        sonuc="Bilgi içerideyse hep aynı kişi, props ile dışarıdan gelirse her kart farklı kişi."
      >
        <div className="izgara">
          <OgrenciKarti ad="Onur Yağız" numara={101} bolum="Bilgisayar" />
          <OgrenciKarti ad="Ercan Yürümez" numara={102} bolum="Elektronik" />
          <OgrenciKarti ad="Fatih Özçelik" numara={103} bolum="Bilgisayar" />
          <OgrenciKarti ad="Altan Emre" numara={104} bolum="Makine" />
        </div>
      </Ornek>

      <Sorular liste={[
        { soru: 'fiyat="10" ile fiyat={10} arasındaki fark ne?', cevap: 'İlki metin, ikincisi sayıdır. "10" + 5 sonucu "105", 10 + 5 sonucu 15 olur (2. örnek).' },
        { soru: "Selamla içinde isim = \"Veli\" yazıp gelen ismi değiştirebilir misin?", cevap: "Değiştirmemelisin. Props sadece okunur; bardaktaki isim yanlışsa kasiyer, yani üst component düzeltir." },
        { soru: "Kutu, içine ne konacağını nereden biliyor?", cevap: "Bilmiyor. children ne ise onu olduğu yere koyuyor (3. örnek)." },
      ]} />

      <p className="sonraki">Sonraki proje: 04_state</p>
    </div>
  );
}

export default App;
