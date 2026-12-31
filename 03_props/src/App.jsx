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

function App(){
  return(

    <div className="sayfa">
      <header className="sayfa-basligi">
        <small>Proje 3</small>
        <h1>Props</h1>
        <p>Üst component'ten alt component'e veri göndermek.</p>
      </header>

      <section className="ornek">
        <h2>1. Aynı component, farklı veri</h2>
        {/*
        Aynı bardak, üzerinde farklı isimler: Selamla her seferinde farklı props ile çağrılıyor.
        Kod bir kez yazıldı; ekrana çıkan sonuç gönderilen veriye göre değişiyor.
        */}
        <Selamla isim="Fatih" yas={21} />
        <Selamla isim="Ercan" yas={49} />
       
       {/* yas gönderilmedi -> Selamla içindeki varsayılan değer(18) kullanılır. */}
        <Selamla isim="Onur" />
      </section>

      <section className="ornek">
          <h2>2. Ürün kartı</h2>
          {/* izgara: kartları yan yana dizen ortak CSS sınıfı(index.css) */}
          <div className="izgara">
            <UrunKarti ad="Kalem" fiyat={10} stokta={true}/>
            <UrunKarti ad="Defter" fiyat={40} stokta={false}/>
            <UrunKarti ad="Silgi" fiyat={5} stokta={true}/>
          </div>
      </section>

      <section className="ornek">
            <h2>3. children</h2>
            <div>
              {/* Kutu ile </Kutu> arasında yazılan her şey Kutu'ya "children" adlı özel prop olarak gider.
              Kutu içeriğin ne olduğunu bilmez; çerçeveyi çizer, içine ne verildiyse onu koyar. */}
              <Kutu baslik="Duyuru">
              <p>Yarın ders yok.</p>
              </Kutu>
              <Kutu baslik="Hatırlatma">
                  <p>Ödev teslimi Cuma günü</p>
                  <button>Tamam</button>
              </Kutu>
            </div>
      </section>

      <section className="ornek cozum">
              <h2>Alıştırma çözümü: OgrenciKarti (4 kez)</h2>
              <div className="izgara">
                <OgrenciKarti ad="Onur Yağız" numara={101} bolum="Bilgisayar" />
                <OgrenciKarti ad="Ercan Yürümez" numara={102} bolum="Elektronik" />
                <OgrenciKarti ad="Fatih Özçelik" numara={103} bolum="Bilgisayar" />
                <OgrenciKarti ad="Altan Emre" numara={104} bolum="Makine" />
              </div>
      </section>

      <p className="sonraki">Sonraki proje: 04_state</p>
    </div>
  );
}

export default App;