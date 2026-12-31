/*
 Görev: Ad, meslek ve yaşı değişkenlerden gelen bir kartvizit component'i yazmak.

 GERÇEK HAYATTAN
   Üzerine isim BASILMIŞ bir Lego figürü gibi. Kaç tane takarsan tak, hepsi aynı kişidir.

 KODDA
   1) Bilgileri fonksiyonun içinde normal değişken olarak tanımla.
   2) JSX içinde { } ile ekrana yaz.
   3) Görünümü className ("kart" sınıfı) ve style nesnesiyle ver.

 BİR SONRAKİ ADIM (Proje 3)
   Farklı kişiler için ismi baskılı değil, dışarıdan yazılabilir yapmak gerekir: PROPS.
*/

function Kartvizit(){
    const ad = "Onur Yağız";
    const meslek = "Yazılım Geliştirici";
    const yas = 32;

    return(
        <div className="kart" style={{maxWidth:320}}>
         {/* Yukarıdaki değişkenlerin değerleri buraya yazılır */}
        <h3>{ad}</h3>
        <p className="soluk" style={{margin: 0}}>{meslek}</p>
        <p style={{margin: 0}}>{yas} yaşında</p>
        </div>
    );
}

export default Kartvizit;