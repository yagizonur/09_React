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

function App() {
  return (
    <div className="sayfa">
      <header className="sayfa-basligi">
        <small>Proje 8</small>
        <h1>useEffect ve API</h1>
        <p>Sayfa açılınca internetten veri çekmek.</p>
      </header>

      <section className="ornek">
        <h2>1. Sayfa açılınca veri çekmek: []</h2>
        <div><KullaniciListesi /></div>
      </section>

      <section className="ornek">
        <h2>2. Bir değer değişince çalışmak: [sayi]</h2>
        <div><SekmeBasligi /></div>
      </section>

      <section className="ornek cozum">
        <h2>Alıştırma çözümü: Seçilen kullanıcının yazıları</h2>
        <div><KullaniciYazilari /></div>
      </section>

      <p className="sonraki">Sonraki proje: 09_useref_usememo_custom_hook</p>
    </div>
  );
}

export default App;