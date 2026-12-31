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
    <div className="sayfa">
      {/* Başka dosyadan gelen component, HTML etiketi gibi kullanılır */}
      <Baslik />
      <section className="ornek">
        <h2>1. Süslü parantez ile JavaScript</h2>
        <div>
          {/* { } içindeki kod çalışır, sonucu ekrana yazılır. */}
          <p>Merhaba {ad}</p>
          <p>Gelecek yıl {yas + 1} yaşında olacaksın.</p>
          <p>Durum: {yas >= 18 ? "Reşit" : "Reşit Değil"}</p>
        </div>
      </section>
      
      <section className="ornek">
      <h2>2. HTML'den farklı kurallar</h2>
      <div>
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
        <input placeholder="Etiket <input/> şeklinde kapatıldı" />
      </div>
      </section>

      <section className="ornek">
            <h2>3. Bir kez yaz, çok kez kullan</h2>
            <div>
              {/* Aynı Lego parçasını üç yere takmak: kodu bir kez yazdık, ekrana üç kez çizildi. */}
              <Selamla/>
              <Selamla/>
              <Selamla/>
            </div>
      </section>

      <section className="ornek cozum">
        <h2>Alıştırma çözümü: Kartvizit</h2>
        <div>
          <Kartvizit/>
        </div>
      </section>
      <AltBilgi/>
    </div>
  );
}
// Bu dosyanın dışarıya verdiği şey App component'idir.
// main.jsx'teki  import App from './App.jsx'  satırı bunu alır.
// default = "dosyanın ana çıktısı". Bu yüzden import ederken { } kullanılmaz.
export default App;
