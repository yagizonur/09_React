/**
 * YANLIŞ ÖRNEK (bilerek hatalı yazıldı): normal değişkenle sayaç
 *
 * GERÇEK HAYATTAN
 *   Bir seyirci golleri kendi kâğıdına yazıyor: 1, 2, 3...
 *   Görevliye haber vermediği için tabelada hâlâ 0 yazıyor.
 *
 * KODDA
 *   Butona basınca konsolda (F12) sayı artıyor ama EKRANDA HEP 0 yazıyor. İki sebebi var:
 *
 *   1) React'in haberi yok.
 *      sayi++ sadece bir değişkeni artırır. React ekranı, set fonksiyonu çağrılınca yeniler.
 *
 *   2) Haberi olsa bile değer kaybolurdu.
 *      Component her çizimde BAŞTAN çalışır; "let sayi = 0" satırı da tekrar çalışır.
 *      Seyircinin her seferinde yeni, boş bir kâğıt alması gibi.
 *
 * ÇÖZÜM: useState. Değeri saklar ve değişince ekranı yeniler. (Sayac.jsx)
 */

function YanlisSayac(){
    let sayi = 0; // Her çizimde yeniden oluşur ve 0 olur.

    function artir()
    {
        sayi++; // Değişken artıyor ama React'in bundan haberi yok!
        console.log("YanlisSayac içindeki sayı:",sayi) // Konsolda artıyor...
    }

    return <button onClick={artir}>Yanlış Sayaç: {sayi}</button>; // ...ama ekranda hep 0
}

export default YanlisSayac;