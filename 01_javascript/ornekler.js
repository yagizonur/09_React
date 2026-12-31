/*
    REACT'TEN ÖNCE BİLİNMESİ GEREKEN JAVASCRIPT
    ---------------------------------------------------------------------------
    Bu dosyada React yok. React kodunda her gün karşına çıkacak 6 JavaScript özelliği var.

    GERÇEK HAYATTAN: MAHALLE BAKKALI
      Bütün konuları aynı bakkal dükkânı üzerinden düşüneceğiz: tabelası, kasası,
      fişleri, alışveriş poşeti, listesi ve rafları.

    ÇALIŞTIRMA
      Yol 1) VS Code terminalinde, bu klasördeyken:   node ornekler.js
             (Node.js kurulu olmalı: https://nodejs.org/en/download)
      Yol 2) Kurulum yapmadan: tarayıcıda F12 → Console sekmesine örneği yapıştır.
             Tarayıcı yapıştırmaya izin vermezse önce "allow pasting" yazıp Enter'a bas.
*/

// ___________________________________ 1. let ve const ___________________________________
// BAKKALDA: Dükkânın adı hep aynıdır (const). Kasadaki para gün boyu değişir (let).
//
// const: ikinci kez değer atanamaz (C#'taki readonly gibi). React'te neredeyse her şey const'tur.
// let:   sonradan yeni değer atanabilir.
// Eski kodlarda "var" da görürsün; yeni kodda kullanılmaz.
const isim = "Ercan";
let yas = 49;
yas = 46; // Sorun yok: let ile tanımlandı.
//isim = "Fatih" // Baştaki // işaretini silersen hata alırsın: const'a yeniden değer atanamaz.
console.log("1.const/let:",isim,yas);

// ______________________ 2.Arrow function(ok fonksiyonu) _____________________
// BAKKALDA: "Lütfen bana iki ekmek verir misiniz?" ile "İki ekmek!" aynı işi görür; ikincisi kısadır.
//
// Fonksiyon yazmanın kısa yolu. C#'taki lambda ile aynı: (a, b) => a + b
// Aşağıdaki iki fonksiyon aynı işi yapar; ilki klasik, ikincisi ok fonksiyonu.
function toplaKlasik(a,b){
    return a + b
}

const topla = (a,b) => a + b // Tek ifade varsa { } ve return yazılmaz; sonuç kendiliğinden döner.
console.log("2.Arrow function:",toplaKlasik(2,3), topla(2,3))

// ______________________ 3.Template Literal _____________________
// BAKKALDA: Hazır basılı fiş: "Sayın ______, borcunuz ______ TL". Sadece boşluklar doldurulur.
//
// Metnin içine değişken yerleştirmek. C#'taki $"Merhaba {isim}" ile aynı iş.
// İki farkı var: normal tırnak yerine ters tırnak (`), {isim} yerine ${isim} yazılır.
console.log(`3.Template literal: Merhaba ${isim}, yaşın ${yas}`);

// ______________________ 4. Destructuring(parçalama) _____________________
// BAKKALDA: Poşeti boşaltıp içindekileri tezgâha tek tek dizmek. Artık "poşetteki süt" değil, "süt" dersin.
//
// Nesnenin alanlarını tek satırda ayrı değişkenlere çıkarmak. React'te props'u böyle alırız.
// Nesnelerde eşleşme İSME göredir: değişken adı, alan adıyla aynı olmalı.
const ogrenci = {ad:"Ercan", bolum:"Bilgisayar"};
const {ad,bolum} = ogrenci; // Uzun hali: const ad = ogrenci.ad; const bolum = ogrenci.bolum;
console.log("4. Nesne destructuring:",ad,bolum)

// Dizilerde eşleşme SIRAYA göredir: ilk değişken ilk elemanı alır, isimleri sen seçersin.
// React'te useState'i hep böyle göreceksin: const [sayi, setSayi] = useState(0);
const[ilk,ikinci] = ["kırmızı","mavi"];
console.log("4.Dizi destructuring:",ilk,ikinci);


// ______________________ 5.Spread operatörü(...) _____________________
// BAKKALDA: Alışveriş listesinin fotokopisini çekip altına bir ürün daha yazmak. Asıl liste bozulmaz.
//
// Üç nokta, bir dizinin ya da nesnenin içindekileri yenisine kopyalar.
// React'te eldeki veriyi değiştirmek yerine değişmiş bir KOPYASINI oluştururuz.
// Bunun nedenini Proje 4'te (state) göreceğiz.
const eskiListe = [1,2,3];
const yeniListe = [...eskiListe,4]; // [1, 2, 3, 4]. eskiListe hâlâ [1, 2, 3].
console.log("5. Dizi Spread:",eskiListe,yeniListe);

const guncelOgrenci = {...ogrenci, bolum:"Elektronik"}; // Tüm alanları kopyala, sonra bolum'un üzerine yaz.
console.log("5. Nesne Spread:",guncelOgrenci);

// ______________________ 6. map ve filter _____________________
// BAKKALDA: map    = raftaki HER ürüne fiyat etiketi basmak. 4 ürün girer, 4 etiket çıkar.
//           filter = son kullanma tarihi geçenleri ayıklamak. Sadece uygun olanlar kalır.
//
// map:    her elemanı dönüştürür. Sonuç aynı uzunlukta YENİ bir dizidir.   (LINQ: Select)
// filter: koşula uyan elemanları seçer. Sonuç YENİ, daha kısa olabilen bir dizidir. (LINQ: Where)
// React'te listeleri ekrana basmak için map kullanılır.
const sayilar = [1, 2, 3, 4];
console.log("6. map(her sayının karesi):",sayilar.map(s => s * s));
console.log("6. filter(çift sayılar):",sayilar.filter(s => s % 2 === 0)); 

// ______________________ Bonus: Ternary ve && _____________________ 
// BAKKALDA: Kapıdaki yazı: dükkân açıksa "AÇIK", değilse "KAPALI"  → ternary (ikisinden biri)
//           Taze ekmek varsa "Sıcak ekmek geldi" yazısı as, yoksa asma → && (ya var ya yok)
//
// React'te "koşula göre göster" için kullanılır.
//   kosul ? A : B  → koşul doğruysa A, yanlışsa B (kısa if-else)
//   kosul && A     → koşul doğruysa A; yanlışsa A'ya hiç bakılmaz
console.log("Bonus Ternary:",yas >= 18 ? "Reşit" : "Reşit değil");
console.log("Bonus &&:",yas >= 18 && "Ehliyet alabilir");


// ________________________ ALIŞTIRMA ÇÖZÜMÜ __________________________
// Görev: Aşağıdaki ürün dizisiyle
//   (1) fiyatı 20'den büyük ürünleri bul
//   (2) sadece ürün adlarından oluşan bir dizi oluştur
//   (3) spread ile yeni bir ürün ekle
const urunler = [
  { ad: "Kalem", fiyat: 10 },
  { ad: "Defter", fiyat: 40 },
  { ad: "Silgi", fiyat: 5 },
];

console.log("\nAlıştırma 1:",urunler.filter(u => u.fiyat > 20));
console.log("Alıştırma 2:",urunler.map(u => u.ad));
console.log("Alıştırma 3:",[...urunler, { ad: "Cetvel", fiyat: 15 }]);
