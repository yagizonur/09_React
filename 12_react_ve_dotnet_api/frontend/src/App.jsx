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
        <div className="sayfa">
            <header className="sayfa-basligi">
                <small>Proje 12</small>
                <h1>Stok Yönetimi</h1>
                <p>React + ASP.NET Core Web API + SQL Server ile ürün ekle, listele, güncelle ve sil</p>
            </header>

            <section className="ornek">
                <h2>{duzenlenen ? `${duzenlenen.ad}` : "Yeni ürün ekle"}</h2>
                <div>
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
                </div>
            </section>

            <section className="ornek">
            <h2>Ürünler ({urunler.length})</h2>
            {/*
             <> </> (Fragment) NEDİR?
             JSX'te bir yere tek bir eleman yazılabilir. Aşağıda ise && işaretinden sonra iki eleman var:
             <input> ve <UrunListesi>. İkisini bir şeyin içine koymak zorundayız.
             <div> da koyabilirdik ama sayfaya gereksiz bir kutu eklenir, CSS düzeni bozulabilirdi.
             Fragment iki elemanı birlikte tutar ama sayfaya hiçbir etiket eklemez. 
            */}
            <div>
                {yukleniyor && <Yukleniyor />}
                {hata && <p className="hata">Ürünler yüklenemedi: {hata}. Web API çalışıyor mu ?</p>}
                {!yukleniyor && !hata && (
                    <> 
                     <input value={arama} onChange={(e) => setArama(e.target.value)} placeholder="Ürün ara..." />
                     <UrunListesi urunler = {gosterilecek} onDuzenle = {setDuzenlenen} onSil={handleSil} />
                    </>
                )}
            </div>
            </section>

            <p className="sonraki">Sonraki proje: 13_axios_ve_jwt</p>
        </div>
    );
}

export default App;

