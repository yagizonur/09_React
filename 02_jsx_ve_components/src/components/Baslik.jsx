/*
 Baslik - sayfanın üst başlığı

 GERÇEK HAYATTAN
   Bu bir Lego parçası, bu dosya da onun kutusu. Her parça türünü ayrı kutuda tutarsan
   aradığını hemen bulursun ve başka bir evde de kullanabilirsin.

 KODDA
   Her component'i kendi dosyasına yazarız (C#'ta her class'a ayrı .cs dosyası gibi).
   Dosya adı component adıyla aynı olur: Baslik -> Baslik.jsx

 BİR COMPONENT DOSYASININ 3 BÖLÜMÜ
   1) import satırları (varsa)      -> başka kutulardan alınan parçalar
   2) function Baslik() {...}       -> parçanın kendisi
   3) export default Baslik;        -> "bu kutudan Baslik çıkar"

 App.jsx'te kullanımı:
   import Baslik from "./components/Baslik"   -> parçayı kutudan al
   <Baslik/>                                  -> yerine tak
*/

function Baslik(){
    return(
        // <header>, <small>, <h1>, <p> küçük harfle başladığı için normal HTML etiketi olarak çizilir.
        <header className="sayfa-basligi">
            <small>Proje 2</small>
            <h1>JSX ve Component</h1>
            <p>React'in iki temel taşı: JSX ile arayüz yazmak ve arayüzü parçalara bölmek.</p>
        </header>
    );
}

export default Baslik;