/**
 * KonuAnlatimi — anasayfada görünen ders
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var.
 * Asıl kodlar App.jsx'te (rotalar), components/ ve pages/ klasörlerinde.
 */
import { Link } from "react-router";
import BinaPlani from "./BinaPlani.jsx";
import Yazim from "./Yazim.jsx";
import Ornek from "./Ornek.jsx";
import Sorular from "./Sorular.jsx";

function KonuAnlatimi() {
  return (
    <div className="konu-anlatimi">
      <section className="konu">
        <h2>Sayfa değişiyor ama yenilenmiyor</h2>
        <p>
          Büyük bir binaya bir kez girer, sonra koridordan odadan odaya geçersin. Her oda için sokağa çıkıp
          kapıdan yeniden girmezsin. React Router'da <strong>bina</strong> site, <strong>oda numarası</strong> adres,
          <strong> oda</strong> da sayfadır.
        </p>
        <BinaPlani />
      </section>

      <section className="konu">
        <h2>Nasıl yazılır?</h2>
        <p>Girişteki kat planı gibi: hangi numarada hangi oda var?</p>
        <Yazim
          kod={'<Route element={<Layout />}>\n  <Route path="urunler" element={<Urunler />} />\n  <Route path="urunler/:id" element={<UrunDetay />} />\n  <Route path="*" element={<SayfaBulunamadi />} />\n</Route>'}
          parcalar={[
            { ad: "<Layout />", aciklama: "Koridor. Menü ve başlık her sayfada aynı kalır." },
            { ad: 'path="urunler"', aciklama: "Bu adres açılınca Urunler sayfası gösterilir." },
            { ad: ":id", aciklama: "Değişken kısım. /urunler/3 ve /urunler/5 aynı sayfayı açar." },
            { ad: 'path="*"', aciklama: "Yukarıdakilerin hiçbiri değilse: 404 sayfası." },
          ]}
        />
      </section>

      <Ornek
        no="1"
        baslik="Sayfaya gitmek: Link ve Outlet"
        dosya="Layout.jsx"
        hayattan="Koridordaki yön tabelaları her yerde aynıdır, sadece girdiğin oda değişir."
        kod={`
<a href="/hakkinda">    // ✗ sayfa baştan yüklenir
<Link to="/hakkinda">   // ✓ sadece içerik değişir

<nav>...menü...</nav>
<main>
  <Outlet />            // açılan sayfa buraya gelir
</main>
        `}
        dene={[
          "F12 → Network'ü aç, bağlantıya bas: yeni bir HTML isteği gitmez.",
          "Menüde hangi bağlantının renkli olduğuna bak (NavLink).",
        ]}
        sonuc="Site içinde her zaman Link kullan. a href sadece başka sitelere gitmek için."
      >
        <Link to="/hakkinda">Hakkında sayfasına git</Link>
      </Ornek>

      <Ornek
        no="2"
        baslik="Adresteki numarayı okumak: useParams"
        dosya="UrunDetay.jsx"
        hayattan="Otel katındaki odalar aynı düzendedir. Hangisinde olduğunu kapı numarasından anlarsın."
        kod={`
// adres: /urunler/3
const { id } = useParams();   // "3"

URUNLER.find(u => u.id === id)
// ✗ 3 === "3" yanlıştır, ürün bulunamaz

URUNLER.find(u => u.id === Number(id))
// ✓
        `}
        dene={[
          "3 numaralı ürüne git, sonra adres çubuğunda 3 yerine 5 yaz.",
          "999 yaz: “Ürün bulunamadı” görünür.",
        ]}
        sonuc="Adresten gelen her şey metindir. Sayıyla karşılaştırmadan önce Number ile çevir."
      >
        <Link to="/urunler/3">3 numaralı ürüne git</Link>
      </Ornek>

      <Ornek
        no="3"
        baslik="Filtreyi adreste tutmak: useSearchParams"
        dosya="Urunler.jsx"
        hayattan="“Ürünler odası, telefon rafı” dersen arkadaşın tam senin baktığın yere gelir."
        kod={`
const [params, setParams] = useSearchParams();

params.get("kategori")          // "telefon"
setParams({ kategori: "ev" })   // ?kategori=ev
setParams({})                   // filtre kalkar
        `}
        dene={[
          "Bağlantıya bas: telefonlar seçili gelir.",
          "Kategori değiştir ve adres çubuğunu izle.",
          "F5'e bas: seçim kaybolmaz.",
        ]}
        sonuc="Paylaşılması veya yenilenince kalması gereken seçim adreste durmalı."
      >
        <Link to="/urunler?kategori=telefon">Sadece telefonları göster</Link>
      </Ornek>

      <Ornek
        no="4"
        baslik="Kapıdaki görevli: korumalı sayfa"
        dosya="KorumaliRota.jsx, Giris.jsx"
        hayattan="Kaydın yoksa görevli seni danışmaya yollar, eline “Panel odasına gidecekti” notunu verir. Kayıt olunca doğrudan oraya gidersin."
        kod={`
if (!kullanici) {
  return <Navigate to="/giris"
    state={{ geldigiYer: konum.pathname }} />;
}
return <Outlet />;   // ✓ giriş yapılmış, geç

// Giriş tamamlanınca:
navigate(hedef);     // nottaki adrese git
        `}
        dene={[
          "Panel'e git: giriş sayfasına yönlendirilirsin.",
          "Bir isim yazıp gir: anasayfa değil, Panel açılır.",
          "Panel'de F5'e bas: giriş bilgisi silinir (çözümü Proje 13'te).",
        ]}
        sonuc="Bu sadece ekranda gizlemedir. Gerçek koruma sunucuda yapılır."
      >
        <Link to="/panel">Panel'e git</Link>
      </Ornek>

      <Ornek
        no="5"
        baslik="Olmayan sayfa: 404"
        dosya="SayfaBulunamadi.jsx"
        hayattan="Binada 999 numaralı oda yok. Görevli “böyle bir oda yok” der, seni boş koridorda bırakmaz."
        kod={`
<Route path="*" element={<SayfaBulunamadi />} />

// * = yukarıdakilerin hiçbiri eşleşmezse
        `}
        dene={[
          "Bağlantıya bas.",
          "Adres çubuğuna kafandan bir şey yazıp dene.",
        ]}
        sonuc="Her sitede bir path=&quot;*&quot; rotası olsun."
      >
        <Link to="/olmayan-bir-sayfa">Olmayan bir sayfaya git</Link>
      </Ornek>

      <Sorular liste={[
        { soru: "Bağlantıya tıklayınca sepetteki ürünler kayboluyor. Neden?", cevap: "<a href> kullanılmış olabilir. Sayfa baştan yüklenince state sıfırlanır. <Link to> kullan (1. örnek)." },
        { soru: "useParams'tan gelen id ile ürün bulunamıyor. Neye bakarsın?", cevap: "id metindir. Number(id) ile sayıya çevir (2. örnek)." },
        { soru: "Link varken useNavigate neden gerekli?", cevap: "Link'e kullanıcı tıklar. Giriş tamamlanınca olduğu gibi, yönlendirmeyi kodun yapması gerekiyorsa useNavigate kullanılır (4. örnek)." },
      ]} />
    </div>
  );
}

export default KonuAnlatimi;
