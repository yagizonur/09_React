/*
  JSX VE COMPONENT

  ==========================================================
  GERÇEK HAYATTAN: LEGO
  ==========================================================
  Lego'da bir ev tek parça halinde gelmez. Kapı, pencere, duvar ayrı parçalardır.
  Aynı pencereyi evin dört yerine takabilirsin; her pencereyi baştan yapmazsın.

    Lego parçası       -> component   (başlık, kart, buton...)
    Biten ev           -> sayfa
    Parçanın çizimi    -> JSX         (parçanın nasıl görüneceğini anlatır)

  ==========================================================
  COMPONENT NEDİR?
  ==========================================================
  JSX döndüren bir JavaScript fonksiyonudur. HTML etiketi gibi kullanılır: <Selamla />

  İki kural:
    1) Adı BÜYÜK harfle başlar: Selamla ✓ selamla ✗
       (React küçük harfle başlayanları HTML etiketi sanar: <div>, <p>)
    2) JSX döndürür (hiçbir şey göstermeyecekse null)

  ==========================================================
  JSX NEDİR?
  ==========================================================
  JavaScript dosyasının içinde HTML'e benzeyen kod yazmamızı sağlar. Ama HTML DEĞİLDİR;
  tarayıcı onu anlamaz. Vite (projeyi çalıştıran araç) önce düz JavaScript'e çevirir:

    Yazdığın:  <h1 className="baslik">Merhaba</h1>
    Çevrilen:  React.createElement("h1", {className:"baslik"},"Merhaba")
    (Güncel sürümlerde fonksiyonun adı farklıdır ama fikir aynıdır.)

  ==========================================================
  SÜSLÜ PARANTEZ { }
  ==========================================================
  JSX'in içinde "burada JavaScript var" demektir. İçine sadece DEĞER ÜRETEN kod yazılır.
  Kendine sor: "Bunu bir değişkene atayabilir miyim?"
    ✓ {ad}   {yas + 1}   {yas >= 18 ? "Reşit" : "Değil"}
    ✗ if ve for: bunlar değer değil komuttur (çözümü Proje 6'da)
*/

// Başka dosyalardaki component'leri içeri alıyoruz. C#'taki using gibi düşünebilirsin.
// "./components/Baslik.jsx" -> bu dosyanın bulunduğu yerden components klasörüne git.
import Baslik from "./components/Baslik";
import AltBilgi from "./components/Altbilgi";
import Kartvizit from "./components/Kartvizit";

// Konuyu ekranda anlatan parçalar (ders/ klasörü sadece sayfanın görünümü içindir).
// Bunlar da component: Ornek'in içine yazılan başlık, kod gibi bilgilerin nasıl gittiğini Proje 3'te göreceksin.
import LegoEv from "./ders/LegoEv.jsx";
import Yazim from "./ders/Yazim.jsx";
import Ornek from "./ders/Ornek.jsx";
import Sorular from "./ders/Sorular.jsx";
import "./ders/ders.css";

// Aynı dosya içinde tanımlanmış küçük bir component.
// Sadece bu dosyada kullanılacağı için export edilmedi.
function Selamla() {
  return <p>👋 Merhaba! Ben bir component'im.</p>
}


// App: uygulamanın ana component'i. main.jsx bunu alıp sayfaya çizer.
// App, Lego'nun taban plakasıdır: bütün parçalar onun üzerine takılır.
//   App
//    ├─ Baslik
//    ├─ Selamla (3 kez)
//    ├─ Kartvizit
//    └─ AltBilgi
function App() {
  // Normal JS değişkenleri. JSX içinde { } ile kullanacağız.
  const ad = "Fatih";
  const yas = 21;

  return (
    <div className="sayfa ders">
      {/* Başka dosyadan gelen component, HTML etiketi gibi kullanılır */}
      <Baslik />

      <section className="konu">
        <h2>Component nedir?</h2>
        <p>
          Lego'da ev tek parça gelmez: kapı, pencere, duvar ayrıdır ve aynı pencereyi istediğin kadar yere
          takabilirsin. React'te bu parçalara <strong>component</strong> denir. Sayfa, component'lerin
          üst üste takılmasıyla oluşur.
        </p>
        <p>Bir sayfanın parça parça nasıl kurulduğunu izle:</p>
        <LegoEv />
      </section>

      <section className="konu">
        <h2>Nasıl yazılır?</h2>
        <p>Component, ekranda görünecek şeyi döndüren bir fonksiyondur. HTML'e benzeyen kısma <strong>JSX</strong> denir.</p>
        <Yazim
          kod={'function Selamla() {\n  return <p>Merhaba {ad}</p>;\n}\n\n<Selamla />'}
          parcalar={[
            { ad: "Selamla", aciklama: "Parçanın adı. Büyük harfle başlar, yoksa React onu HTML etiketi sanır." },
            { ad: "<p>Merhaba", aciklama: "JSX: parçanın çizimi. HTML'e benzer ama JavaScript'in içindedir." },
            { ad: "{ad}", aciklama: "Süslü parantez: “burada JavaScript var, sonucunu yaz”." },
            { ad: "<Selamla />", aciklama: "Parçayı yerine takmak. İstediğin kadar tekrarlayabilirsin." },
          ]}
        />
      </section>

      <Ornek
        no="1"
        baslik="Süslü parantez ile JavaScript"
        dosya="App.jsx"
        hayattan="Lego kutusundaki boş isim etiketi. Etiketin yeri bellidir, üzerine ne yazılacağı sonradan belli olur."
        kod={`
const ad = "Fatih";
const yas = 21;

<p>Merhaba {ad}</p>
<p>Gelecek yıl {yas + 1} yaşında...</p>
<p>{yas >= 18 ? "Reşit" : "Reşit Değil"}</p>

{if (yas > 18) ...}  // ✗ if bir değer değil
        `}
        dene={[
          "App.jsx'te ad değişkenini kendi adınla değiştir ve kaydet.",
          "yas değerini 15 yap: iki satır birden değişir.",
        ]}
        sonuc="{ } içine sadece sonucu bir değer olan kod yazılır."
      >
        {/* { } içindeki kod çalışır, sonucu ekrana yazılır. */}
        <p>Merhaba {ad}</p>
        <p>Gelecek yıl {yas + 1} yaşında olacaksın.</p>
        <p>Durum: {yas >= 18 ? "Reşit" : "Reşit Değil"}</p>
      </Ornek>

      <Ornek
        no="2"
        baslik="HTML'den farklı üç kural"
        dosya="App.jsx"
        hayattan="Lego parçası eski bir oyuncağa benzer ama çıkıntıları farklıdır. JSX de HTML'e benzer, birkaç yerde ayrılır."
        kod={`
<p class="soluk">            // ✗ HTML yazımı
<p className="soluk">        // ✓ JSX yazımı

<p style="color: white">     // ✗ metin
<p style={{ color: "white" }}> // ✓ nesne

<input>                      // ✗ kapanmamış
<input />                    // ✓ kapanmış
        `}
        dene={[
          "App.jsx'te style içindeki backgroundColor değerini \"tomato\" yap.",
          "<input /> satırındaki / işaretini sil: sayfa hata verir. Geri koy.",
        ]}
        sonuc="class yerine className, style için nesne, her etiket kapanır."
      >
        {/* 1) class yerine className yazılır.
            Sebep: "class" JavaScript'te zaten sınıf tanımlamak için kullanılan bir kelimedir.
        */}
        <p className="soluk">Bu paragrafın rengi className ile verildi</p>

        {/* 2) style bir NESNEDİR, metin değil.
          Çift süslü parantez özel bir yazım değildir, iki ayrı şey üst üste gelir:
            Dıştaki { } -> "burada JavaScript başlıyor"
            İçteki  { } -> bir JavaScript nesnesi
          Özellik adları camelCase yazılır: background-color -> backgroundColor
          Sayı yazılırsa "px" kabul edilir: padding: 8 -> "8px"
        */}
        <p style={{backgroundColor: "#0e7490", color: "white", padding: 8, borderRadius: 6}}>
          Bu paragrafın stili style nesnesiyle verildi.
        </p>
        {/* 3) İçine bir şey yazılmayan etiketler sonda / ile kapatılır: <input />, <br />, <img /> */}
        <input placeholder="<input /> kapatıldı" />
      </Ornek>

      <Ornek
        no="3"
        baslik="Bir kez yaz, çok kez kullan"
        dosya="App.jsx"
        hayattan="Aynı pencereyi evin üç yerine takmak. Her pencereyi baştan tasarlamazsın."
        kod={`
function Selamla() {
  return <p>👋 Merhaba! Ben ...</p>
}

<Selamla/>
<Selamla/>
<Selamla/>   // ✓ kod bir tane, ekranda üç tane
        `}
        dene={[
          "App.jsx'te Selamla fonksiyonundaki yazıyı değiştir.",
          "Üç satırın birden değiştiğini gör.",
          "Bir <Selamla/> daha ekle.",
        ]}
        sonuc="Component'i bir yerde düzeltirsin, kullanıldığı her yerde düzelir."
      >
        {/* Aynı Lego parçasını üç yere takmak: kodu bir kez yazdık, ekrana üç kez çizildi. */}
        <Selamla/>
        <Selamla/>
        <Selamla/>
      </Ornek>

      <Ornek
        cozum
        no="✓"
        baslik="Alıştırma çözümü: Kartvizit"
        dosya="Kartvizit.jsx"
        hayattan="Üzerine isim basılmış bir Lego figürü. Kaç tane takarsan tak, hepsi aynı kişidir."
        kod={`
function Kartvizit() {
  const ad = "Onur Yağız";
  const meslek = "Yazılım Geliştirici";

  return (
    <div className="kart">
      <h3>{ad}</h3>
      <p>{meslek}</p>
    </div>
  );
}
        `}
        dene={[
          "Kartvizit.jsx'te bilgileri kendininkiyle değiştir.",
          "App.jsx'e ikinci bir <Kartvizit/> ekle: ikisi de aynı kişi olur.",
        ]}
        sonuc="Her kartta farklı kişi göstermek için bilgiyi dışarıdan vermek gerekir. Bu, Proje 3'ün konusu: props."
      >
        <Kartvizit/>
      </Ornek>

      <Sorular liste={[
        { soru: "<selamla /> yazdın ama ekranda bir şey çıkmadı. Neden?", cevap: "Küçük harfle başladığı için React onu HTML etiketi sandı. Doğrusu <Selamla />." },
        { soru: "style={{ ... }} yazarken neden iki süslü parantez var?", cevap: "Dıştaki “burada JavaScript var” der, içteki bir nesnedir (2. örnek)." },
        { soru: "Aynı kartı sayfada 10 kez göstereceksin. Kodu kaç kez yazarsın?", cevap: "Bir kez. Component'i yazar, <Kart /> etiketini 10 kez kullanırsın (3. örnek)." },
      ]} />

      <AltBilgi/>
    </div>
  );
}
// Bu dosyanın dışarıya verdiği şey App component'idir.
// main.jsx'teki  import App from './App.jsx'  satırı bunu alır.
// default = "dosyanın ana çıktısı". Bu yüzden import ederken { } kullanılmaz.
export default App;
