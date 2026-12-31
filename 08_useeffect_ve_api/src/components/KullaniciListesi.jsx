/**
 * KullaniciListesi — sayfa açılınca API'den veri çekmek
 *
 * Bu component, React'te veri çekmenin STANDART KALIBIDIR: 3 state + 1 useEffect.
 *
 * RESTORANDA                               KODDA
 *   1) Masaya oturdun, tabak boş           İlk çizim: yukleniyor = true → "Yükleniyor..."
 *   2) Siparişi verdin                     useEffect çalışır, fetch isteği gönderir
 *   3) Yemek geldi                         setKullanicilar(veri)
 *      veya "kalmamış" dendi               setHata(mesaj)
 *   4) İki durumda da bekleme bitti        setYukleniyor(false)
 *   5) Yeniden sipariş vermezsin           [] sayesinde useEffect tekrar çalışmaz
 *
 * async / await NEDİR?
 *   Sipariş verince yemek o an gelmez; garson "hazır olunca getireceğim" der.
 *   fetch de cevap yerine bir SÖZ verir (Promise; C#'taki Task gibi).
 *   await, söz yerine gelene kadar fonksiyonu o satırda bekletir. Bu sırada sayfa DONMAZ;
 *   sen yemeği beklerken restoran çalışmaya devam eder.
 *   await sadece başına async yazılmış fonksiyonlarda kullanılabilir.
 */

import { useState, useEffect } from "react";
import Yukleniyor from "./Yukleniyor.jsx";

function KullaniciListesi(){
    const[kullanicilar, setKullanicilar] = useState([]); // Gelen veri(başta boş liste)
    const[yukleniyor, setYukleniyor] = useState(true); // Başta true; sayfa açılır açılmaz yükleniyor.
    const[hata, setHata] = useState(null); // Hata mesajı(yoksa null)

    useEffect(() => {
        // useEffect'e verilen fonksiyonun KENDİSİ async yapılmaz: async fonksiyon hep Promise döndürür,
        // React ise buradan ya hiçbir şey ya da bir temizlik fonksiyonu bekler (Proje 9).
        // Bu yüzden içeride async bir fonksiyon tanımlayıp hemen altında çağırıyoruz.

        async function veriGetir(){
            try{
                // 1) İsteği gönder ve cevabı bekle.
                const cevap = await fetch("https://jsonplaceholder.typicode.com/users");

                // 2) Sunucu hata kodu döndürdüyse (404, 500...) hatayı kendimiz fırlatırız.
                // Çünkü fetch için "sunucudan 404 geldi" de bir cevaptır; sadece hiç cevap
                // alamazsa (ör. internet yoksa) kendiliğinden hata verir.
                if(!cevap.ok) throw new Error("Sunucu hatası");

                // 3) Cevabın gövdesindeki JSON metnini JavaScript dizisine çevir.
                const veri = await cevap.json();

                // 4) Veriyi state'e koy -> yeniden çizim -> liste ekranda
                setKullanicilar(veri);
            }catch(err){
                // İnternet yoksa, adres yanlışsa veya yukarıda hata fırlattıysak buraya gelir.
                setHata(err.message);
            }finally {
                // Başarılı da olsa, hata da olsa yükleme bitti.
                setYukleniyor(false);
            }
        }
        veriGetir();
    }, []); // Boş dizi -> sadece sayfa açılınca bir kez çalış

    // Üç durumu sırayla kontrol et (erken return, Proje 6)
    if(yukleniyor) return <Yukleniyor/>;
    if(hata) return <p className="hata">Hata: {hata}</p>;

    // Buraya geldiysek veri başarıyla gelmiş demektir.
    return(
        <ul>
            {kullanicilar.map(k => (
                <li key={k.id}>
                    {k.name} <span className="soluk">({k.email})</span>
                </li>
            ))}
        </ul>
    );
}

export default KullaniciListesi;