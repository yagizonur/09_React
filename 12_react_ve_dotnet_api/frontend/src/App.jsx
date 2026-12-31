/*
 PROJE 12 - Stok Yönetimi (React + ASP.NET Core Web API + SQL Server)

 GERÇEK HAYATTAN: MAĞAZA VE DEPO
   Müşteri depoya giremez. Tezgâhtara söyler; tezgâhtar isteği kontrol eder, depoya gider,
   ürünü getirir veya "yok" der.

     Müşteri      -> React        (5173)
     Tezgâhtar    -> Web API      (5000)
     Depo         -> SQL Server   (StokDB)

   Neden müşteri depoya giremiyor? Girseydi istediğini alır, istediğini bozardı.
   React de veritabanına asla doğrudan bağlanmaz; kuralları API uygular.

 KODDA
   React  --axios-->  Web API  --EF Core-->  SQL Server      (cevap aynı yoldan döner)

   App.jsx          -> state'ler burada: ürün listesi, düzenlenen ürün, arama metni
   UrunFormu.jsx    -> ekleme ve düzenleme formu
   UrunListesi.jsx  -> tablo; butonlara basılınca App'e haber verir
   api.js           -> API'ye giden bütün istekler

 EKRAN NASIL GÜNCELLENİYOR?
   Tezgâhtar "ürünü sildim" deyince bütün depoyu yeniden saydırmayız, elimizdeki listeden çizeriz.
   Kodda da listeyi baştan çekmiyoruz; sunucu onaylayınca "urunler" state'ini biz güncelliyoruz.
*/

import { useState, useEffect } from "react";
import { urunEkle, urunGuncelle, urunleriGetir, urunSil } from "./api.js";
import Yukleniyor from "./components/Yukleniyor.jsx";
import UrunFormu from "./components/UrunFormu.jsx";
import UrunListesi from "./components/UrunListesi.jsx";

// Konuyu ekranda anlatan parçalar (ders/ klasörü sadece sayfanın görünümü içindir)
import DepoYolu from "./ders/DepoYolu.jsx";
import Yazim from "./ders/Yazim.jsx";
import Ornek from "./ders/Ornek.jsx";
import Sorular from "./ders/Sorular.jsx";
import "./ders/ders.css";

function App() {
    const[urunler, setUrunler] = useState([]);
    const[yukleniyor, setYukleniyor] = useState(true);
    const[hata, setHata] = useState(null);
    const[duzenlenen, setDuzenlenen] = useState(null); // null -> form "yeni ürün" modunda
    const[arama, setArama] = useState("");

    // Sayfa açılınca ürünleri bir kez çek (Proje 8'deki kalıp).
    // Proje 9'daki useFetch burada yetmezdi: o sadece veriyi okur, biz listeyi sonradan değiştiriyoruz.
    useEffect(() => {
    async function veriGetir() {
        try{
            setUrunler(await urunleriGetir());
        }catch(err){
            setHata(err.message);
        }finally{
            setYukleniyor(false);
        }
    } 

    veriGetir();
    }, []);

    // Form gönderilince UrunFormu bunu çağırır.
    //   duzenlenen doluysa → güncelleme: listedeki eski ürünün yerine yenisini koy (map)
    //   duzenlenen null ise → ekleme: yeni ürünü listenin başına koy
    // Burada try/catch yok: hata UrunFormu'na geçer, o yakalayıp formun altında gösterir.
    async function handleKaydet(bilgi) {
        if(duzenlenen){
            const guncel = await urunGuncelle(duzenlenen.id, bilgi);
            setUrunler(urunler.map((u) => (u.id === guncel.id ? guncel : u)));
            setDuzenlenen(null);
        }else {
            const yeni = await urunEkle(bilgi);
            setUrunler([yeni,...urunler]);
        }
    }

    // Önce onay iste, sonra sunucudan sil, başarılı olursa listeden de çıkar (filter).
    async function handleSil(urun) {
        if(!confirm(`"${urun.ad}" silinsin mi?`)) return;
        try{
            await urunSil(urun.id);
            setUrunler(urunler.filter((u) => u.id !== urun.id));
            // Silinen ürün o sırada formda açıksa formu "yeni ürün" moduna döndür.
            if(duzenlenen?.id === urun.id) setDuzenlenen(null);
        }catch(err){
            alert("Silinemedi: " + err.message);
        }
    }

    // Hesaplanan değer: aramaya uyan ürünler(state değil, her çizimde hesaplanır.)
    const gosterilecek = urunler.filter((u) => 
    u.ad.toLocaleLowerCase("tr").includes(arama.trim().toLocaleLowerCase("tr"))
    );


    return(
        <div className="sayfa ders">
            <header className="sayfa-basligi">
                <small>Proje 12</small>
                <h1>Stok Yönetimi</h1>
                <p>React + ASP.NET Core Web API + SQL Server ile ürün ekle, listele, güncelle ve sil</p>
            </header>

            <section className="konu">
                <h2>Bir ürün veritabanına nasıl ulaşır?</h2>
                <p>
                    Müşteri depoya giremez. Tezgâhtara söyler; tezgâhtar isteği kontrol eder, depoya gider ve cevapla döner.
                    React da veritabanına <strong>asla doğrudan bağlanmaz</strong>, her şeyi Web API'den ister.
                </p>
                <DepoYolu />
            </section>

            <section className="konu">
                <h2>Dört işlem, dört istek</h2>
                <p>Adres aynı kalır, ne istendiğini isteğin türü söyler. Hepsi api.js dosyasındadır.</p>
                <Yazim
                    kod={'api.get("")            // listele\napi.post("", urun)     // ekle\napi.put("/5", urun)    // 5 numaralıyı güncelle\napi.delete("/5")       // 5 numaralıyı sil'}
                    parcalar={[
                        { ad: "get", aciklama: "“Neler var?” Sadece okur, hiçbir şeyi değiştirmez." },
                        { ad: "post", aciklama: "“Bunu ekle.” Id'yi veritabanı verir." },
                        { ad: "put", aciklama: "“Şunun bilgilerini değiştir.” Hangisi olduğu adreste yazar." },
                        { ad: "delete", aciklama: "“Şunu sil.” Geri dönüşü yoktur, bu yüzden önce onay istenir." },
                    ]}
                />
            </section>

            <Ornek
                genis
                no="1"
                baslik={duzenlenen ? `Düzenleniyor: ${duzenlenen.ad}` : "Yeni ürün ekle"}
                dosya="UrunFormu.jsx"
                hayattan="Yeni ürün için boş kart alınır, düzeltme için eski kart dolu haliyle açılır. Kart aynı karttır."
                kod={`
// dört alan tek nesnede
const [form, setForm] = useState(
  duzenlenen ?? BOS_FORM);

// input'un name'i hangi alan olduğunu söyler
setForm({ ...form,
  [e.target.name]: e.target.value });

// App: sunucu onaylayınca listeye ekle
const yeni = await urunEkle(bilgi);
setUrunler([yeni, ...urunler]);  // ✓
                `}
                dene={[
                    "Bir ürün ekle: 2. örnekteki tablonun en üstünde görünür.",
                    "Stoka -5 yaz ve Ekle'ye bas: kırmızı mesaj React'ten değil, .NET'ten gelir.",
                    "Tablodan Düzenle'ye bas: form o ürünün bilgileriyle dolar.",
                ]}
                sonuc="Kuralı asıl uygulayan sunucudur. React'teki kontrol sadece kullanıcıya kolaylıktır."
            >
                    {/* BURADAKİ key LİSTE İÇİN DEĞİL, FORMU SIFIRLAMAK İÇİN
                        UrunFormu alanları kendi state'inde tutar ve başlangıç değeri sadece İLK çizimde
                        okunur (Proje 4). key olmasaydı "Düzenle"ye basınca form eski yazılarla kalırdı.
                        key değişince React "bu başka bir form" der: eskisini siler, yenisini oluşturur.
                        Yeni form da seçilen ürünün bilgileriyle açılır. */}
                    <UrunFormu
                    key={duzenlenen?.id ?? "yeni"}
                    duzenlenen = {duzenlenen}
                    onKaydet={handleKaydet}
                    onVazgec = {() => setDuzenlenen(null)}
                    />
            </Ornek>

            <Ornek
                genis
                no="2"
                baslik={`Ürünler (${urunler.length})`}
                dosya="UrunListesi.jsx"
                hayattan="Mağaza kataloğu ürünleri gösterir ama kendisi silemez. İstediğini işaretlersin, işlemi görevli yapar."
                kod={`
// arama state'ten hesaplanır, istek atılmaz
const gosterilecek = urunler.filter(...);

// önce sunucudan sil, sonra ekrandan
await urunSil(urun.id);
setUrunler(urunler.filter(
  u => u.id !== urun.id));       // ✓

// önce ekrandan silinirse ve sunucu
// hata verirse liste yanlış kalır  // ✗
                `}
                dene={[
                    "Arama kutusuna büyük ve küçük harfle yaz: Türkçe harfler de bulunur.",
                    "Sil'e bas, F12 → Network'te DELETE isteğini ve 204 cevabını gör.",
                    "Web API'yi durdurup sayfayı yenile: hata mesajını gör.",
                ]}
                sonuc="Ekrandaki liste, sunucudaki gerçek listenin kopyasıdır. Önce sunucu onaylar, sonra kopya güncellenir."
            >
            {/*
             <> </> (Fragment) NEDİR?
             JSX'te bir yere tek bir eleman yazılabilir. Aşağıda ise && işaretinden sonra iki eleman var:
             <input> ve <UrunListesi>. İkisini bir şeyin içine koymak zorundayız.
             <div> da koyabilirdik ama sayfaya gereksiz bir kutu eklenir, CSS düzeni bozulabilirdi.
             Fragment iki elemanı birlikte tutar ama sayfaya hiçbir etiket eklemez. 
            */}
                {yukleniyor && <Yukleniyor />}
                {hata && <p className="hata">Ürünler yüklenemedi: {hata}. Web API çalışıyor mu ?</p>}
                {!yukleniyor && !hata && (
                    <> 
                     <input value={arama} onChange={(e) => setArama(e.target.value)} placeholder="Ürün ara..." />
                     <UrunListesi urunler = {gosterilecek} onDuzenle = {setDuzenlenen} onSil={handleSil} />
                    </>
                )}
            </Ornek>

            <Sorular liste={[
                { soru: "React neden SQL Server'a doğrudan bağlanmıyor?", cevap: "React kullanıcının tarayıcısında çalışır; bağlantı bilgisini herkes görür ve istediğini silebilirdi. Kuralları uygulayan API arada durur." },
                { soru: "“Ürünler yüklenemedi” yazıyor. İlk neye bakarsın?", cevap: "Web API çalışıyor mu? backend klasöründe dotnet run yazılmış ve 5000 portunda açılmış olmalı." },
                { soru: "Ürün ekledikten sonra listeyi baştan çekmek gerekir mi?", cevap: "Gerekmez. Sunucu eklenen ürünü geri gönderir, biz onu listenin başına koyarız (1. örnek)." },
            ]} />

            <p className="sonraki">Sonraki proje: 13_axios_ve_jwt</p>
        </div>
    );
}

export default App;

