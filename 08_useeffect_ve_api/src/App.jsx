/**
 * PROJE 8 — useEffect ve API
 *
 * ═══════════════════════════════════════════════════════════════════
 *  GERÇEK HAYATTAN: RESTORANDA SİPARİŞ
 * ═══════════════════════════════════════════════════════════════════
 *  Masaya oturursun, BİR KEZ sipariş verirsin, beklersin. Üç şeyden biri olur:
 *    yemek hazırlanıyor · yemek geldi · "maalesef kalmamış"
 *
 *    Masaya oturmak            → component'in ekrana çizilmesi
 *    Sipariş vermek            → fetch ile istek atmak
 *    Mutfak                    → API (internetteki sunucu)
 *    Siparişi ne zaman vereceğin → useEffect
 *
 * ═══════════════════════════════════════════════════════════════════
 *  PROBLEM: DURMADAN SİPARİŞ VERMEK
 * ═══════════════════════════════════════════════════════════════════
 *  fetch'i doğrudan component'in içine yazarsak:
 *    çizim → fetch → veri gelir → setListe → yeniden çizim → YİNE fetch → ... sonsuza kadar
 *
 *  Component her çizimde baştan çalıştığı için (Proje 4), yemek her geldiğinde aynı yemeği
 *  tekrar sipariş etmiş oluruz. "Bunu bir kez yap" diyebileceğimiz bir yer lazım.
 *
 * ═══════════════════════════════════════════════════════════════════
 *  ÇÖZÜM: useEffect
 * ═══════════════════════════════════════════════════════════════════
 *    useEffect(() => { ...yapılacak iş... }, [bagimliliklar]);
 *
 *  İçindeki kod, component EKRANA ÇİZİLDİKTEN SONRA çalışır. Ne zaman tekrarlanacağını dizi belirler:
 *    []     → bir kez                    "Oturunca sipariş ver, bir daha verme."
 *    [x]    → x her değiştiğinde de      "Masadaki kişi değişirse onun siparişini al."
 *    (yok)  → her çizimden sonra         Nadiren gerekir, dikkatli kullan.
 *
 *  Adı "yan etki"den (side effect) gelir: JSX döndürmek dışında dış dünyaya dokunan işler.
 *  API'den veri çekmek, sekme başlığını değiştirmek, zamanlayıcı kurmak gibi.
 *
 * ═══════════════════════════════════════════════════════════════════
 *  VERİ ÇEKMENİN ÜÇ DURUMU
 * ═══════════════════════════════════════════════════════════════════
 *    yükleniyor  → "Yükleniyor..."      (yemek hazırlanıyor)
 *    hata        → hata mesajı          ("maalesef kalmamış")
 *    başarılı    → veriyi göster        (yemek geldi)
 *  Bu kalıbı iyi öğren: gerçek projelerde sürekli karşına çıkacak. (KullaniciListesi.jsx)
 *
 * C# BENZETMESİ
 *   useEffect(fn, []) ≈ Form_Load / OnInitializedAsync
 *   fetch + await     ≈ HttpClient.GetAsync + await
 *
 * NOTLAR
 *   • Test API'si: https://jsonplaceholder.typicode.com (ücretsiz, kayıt gerektirmez). İnternet gerekir.
 *   • Geliştirme sırasında React effect'leri bilerek İKİ KEZ çalıştırır (StrictMode).
 *     F12 → Network'te iki istek görürsen bu hata değil. Canlı sürümde bir kez çalışır.
 */

import KullaniciListesi from "./components/KullaniciListesi.jsx";
import SekmeBasligi from "./components/SekmeBasligi.jsx";
import KullaniciYazilari from "./components/KullaniciYazilari.jsx";

// Konuyu ekranda anlatan parçalar (ders/ klasörü sadece sayfanın görünümü içindir)
import MasaSiparisi from "./ders/MasaSiparisi.jsx";
import Yazim from "./ders/Yazim.jsx";
import Ornek from "./ders/Ornek.jsx";
import Sorular from "./ders/Sorular.jsx";
import "./ders/ders.css";

function App() {
  return (
    <div className="sayfa ders">
      <header className="sayfa-basligi">
        <small>Proje 8</small>
        <h1>useEffect ve API</h1>
        <p>Sayfa açılınca internetten veri çekmek.</p>
      </header>

      <section className="konu">
        <h2>useEffect ne işe yarar?</h2>
        <p>
          Restoranda masaya oturunca <strong>bir kez</strong> sipariş verirsin. Component ise her çizimde baştan
          çalışır: sipariş kodunu düz yazarsan yemek her geldiğinde yeniden sipariş vermiş olursun, sonsuza kadar.
          useEffect “bunu şu zaman yap” demenin yoludur.
        </p>
        <MasaSiparisi />
      </section>

      <section className="konu">
        <h2>Nasıl yazılır?</h2>
        <p>Sondaki köşeli parantez, işin ne zaman tekrarlanacağını belirler.</p>
        <Yazim
          kod={"useEffect(() => {\n  veriGetir();\n}, [seciliId]);"}
          parcalar={[
            { ad: "useEffect", aciklama: "“Ekran çizildikten sonra çalıştır.”" },
            { ad: "veriGetir()", aciklama: "Yapılacak iş: API'den veri istemek, sekme başlığını değiştirmek..." },
            { ad: "[seciliId]", aciklama: "Ne zaman tekrar? Bu değer değişince. [] yazılırsa sadece bir kez." },
          ]}
        />
      </section>

      <Ornek
        no="1"
        baslik="Sayfa açılınca veri çekmek: []"
        dosya="KullaniciListesi.jsx"
        hayattan="Siparişten sonra üç şeyden biri olur: yemek hazırlanıyor, yemek geldi veya “maalesef kalmamış”."
        kod={`
useEffect(() => {
  async function veriGetir() {
    try {
      const cevap = await fetch("https://...");
      setKullanicilar(await cevap.json());
    } catch (err) {
      setHata(err.message);
    } finally {
      setYukleniyor(false);
    }
  }
  veriGetir();
}, []);  // ✓ sadece bir kez
        `}
        dene={[
          "Sayfayı yenile: kısa bir an “Yükleniyor...” görünür.",
          "F12 → Network → Offline seç ve yenile. Hata mesajını gör, sonra geri al.",
          "Network'te iki istek görürsen normal: geliştirme sırasında React bilerek iki kez çalıştırır.",
        ]}
        sonuc="Veri çekerken üç durumu da göster: yükleniyor, hata, sonuç."
      >
        <KullaniciListesi />
      </Ornek>

      <Ornek
        no="2"
        baslik="Bir değer değişince çalışmak: [sayi]"
        dosya="SekmeBasligi.jsx"
        hayattan="Kapıdaki tahtada “3 boş masa” yazar. Garson onu her dakika değil, sayı değişince düzeltir."
        kod={`
useEffect(() => {
  document.title = \`\${sayi} kez tıklandı\`;
}, [sayi]);  // ✓ sayi değişince

}, []);      // ✗ başlık hep 0 kalır
        `}
        dene={[
          "Butona bas ve tarayıcı sekmesinin adına bak.",
          "SekmeBasligi.jsx'te [sayi] yerine [] yaz: başlık artık değişmez. Geri al.",
        ]}
        sonuc="Effect içinde kullandığın ve değişebilen her değeri diziye yaz."
      >
        <SekmeBasligi />
      </Ornek>

      <Ornek
        cozum
        no="✓"
        baslik="Alıştırma çözümü: seçilen kullanıcının yazıları"
        dosya="KullaniciYazilari.jsx"
        hayattan="Sen menüden seçersin, mutfağa haber vermek garsonun işidir. Buton seçer, useEffect isteği gönderir."
        kod={`
<button onClick={() => setSeciliId(k.id)}>

useEffect(() => {
  if (seciliId === null) return; // seçim yok

  // /users/1/posts, /users/2/posts ...
  yazilariGetir();
}, [seciliId]);  // ✓ seçim değişince
        `}
        dene={[
          "Bir isme bas: o kişinin yazıları gelir.",
          "Başka bir isme bas: seçim değiştiği için yeni istek gider.",
        ]}
        sonuc="Buton sadece seçimi değiştirir. Veriyi getirmek useEffect'in işidir."
      >
        <KullaniciYazilari />
      </Ornek>

      <Sorular liste={[
        { soru: "fetch'i useEffect dışında, doğrudan component'in içine yazarsan ne olur?", cevap: "Veri gelir, state değişir, component yeniden çalışır, yine istek gider... Sonsuz döngü olur." },
        { soru: "[] ile [seciliId] arasındaki fark ne?", cevap: "[] bir kez çalışır. [seciliId] ise ilk çizimde ve seciliId her değiştiğinde çalışır." },
        { soru: "Sunucu 404 döndürdü ama catch çalışmadı. Neden?", cevap: "fetch 404'ü de cevap sayar. if (!cevap.ok) throw new Error(...) satırını sen yazmalısın." },
      ]} />

      <p className="sonraki">Sonraki proje: 09_useref_usememo_custom_hook</p>
    </div>
  );
}

export default App;
