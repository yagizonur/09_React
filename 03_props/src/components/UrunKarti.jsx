/*
 UrunKarti - farklı türde props alan bir ürün kartı

 GERÇEK HAYATTAN
   Bardağın üzerindeki "sütsüz" kutucuğu gibi: işaretliyse barista farklı davranır.
   Burada da stokta bilgisi rozetin rengini ve yazısını değiştirir.

 KODDA
   ad      -> metin         ad="Kalem"
   fiyat   -> sayı          fiyat={10}
   stokta  -> true/false    stokta={true}  -> yeşil "Stokta var"
                            stokta={false} -> kırmızı "Tükendi"

 Burada üç ürünü App.jsx'e elle yazdık. Gerçek projede ürünler API'den liste olarak gelir ve
 her ürün için bir kart otomatik çizilir (Proje 6'da map ile yapacağız).
*/
function UrunKarti({ad, fiyat, stokta}){
    return(
        <div className="kart">
            <h3>{ad}</h3>
            <p style={{margin: "0 0 8px"}}>{fiyat} ₺</p>
            {/* koşul ? doğruysa : yanlışsa
                Hem rozetin CSS sınıfı hem de yazısı stokta değerine göre seçiliyor.
            */}
            <span className= { stokta ? "rozet yesil" : "rozet kirmizi"}>
                {stokta ? "Stokta var" : "Tükendi"}
            </span>
        </div>
    );
}

export default UrunKarti;
