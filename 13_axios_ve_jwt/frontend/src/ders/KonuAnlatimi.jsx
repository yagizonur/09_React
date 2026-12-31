/**
 * KonuAnlatimi — anasayfada görünen ders
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var.
 * children → Anasayfa.jsx'teki gerçek deneme butonları (1. örneğin içinde gösterilir)
 */
import { Link } from "react-router";
import KartOkut from "./KartOkut.jsx";
import Yazim from "./Yazim.jsx";
import Ornek from "./Ornek.jsx";
import Sorular from "./Sorular.jsx";

function KonuAnlatimi({ children }) {
  return (
    <div className="konu-anlatimi">
      <section className="konu">
        <h2>Sunucu seni nasıl tanır?</h2>
        <p>
          İş merkezinin danışmasında kimliğini bir kez gösterir, <strong>ziyaretçi kartı</strong> alırsın.
          Sonra her kapıda kartı okutursun. Kimlik kullanıcı adı ve şifredir, kart da <strong>token</strong> (JWT).
        </p>
        <p>Bir kart seç, hangi kapıların açıldığına bak:</p>
        <KartOkut />
      </section>

      <section className="konu">
        <h2>Kart nasıl okutulur?</h2>
        <p>Her isteğin başına bir satır eklenir. Bunu her sayfada elle yapmak yerine tek yerde yazarız:</p>
        <Yazim
          kod={"api.interceptors.request.use((ayar) => {\n  const token = tokenOku();\n  if (token) ayar.headers.Authorization = `Bearer ${token}`;\n  return ayar;\n});"}
          parcalar={[
            { ad: "interceptors", aciklama: "“Araya giren”: her istek yola çıkmadan önce buradan geçer." },
            { ad: "tokenOku()", aciklama: "Kartı cebinden çıkarmak (localStorage)." },
            { ad: "Authorization", aciklama: "Kartı kapıya okutmak: isteğe eklenen satır." },
            { ad: "return ayar", aciklama: "İsteği yoluna gönder. Yazılmazsa istek gitmez." },
          ]}
        />
      </section>

      <Ornek
        genis
        no="1"
        baslik="Üç kapıyı gerçekten dene"
        dosya="Anasayfa.jsx, istemci.js"
        hayattan="Aynı üç kapıyı önce kartsız, sonra Ayşe'nin, en son yöneticinin kartıyla dene."
        kod={`
// 200 → kapı açıldı ✓
// 401 → kartın yok veya geçersiz ✗
// 403 → kartın geçerli ama yetmiyor ✗

const { status } = await api.get("/notlar");
// token'ı biz yazmadık, interceptor ekledi
        `}
        dene={[
          "Misafirken GET /api/notlar butonuna bas: 401 gelir ve giriş sayfasına yönlendirilirsin.",
          "“ayse” ile gir ve tekrar dene: admin raporu 403 verir.",
          "“admin” ile gir: üçü de 200 olur.",
        ]}
        sonuc="401 “kimsin?” diye sorar, 403 “seni tanıyorum ama giremezsin” der."
      >
        {children}
      </Ornek>

      <Ornek
        no="2"
        baslik="Giriş yapmak ve kartı saklamak"
        dosya="AuthContext.jsx"
        hayattan="Kartı cebine koyarsın. Öğle arasından dönünce danışmaya uğramaz, kartı okutup girersin."
        kod={`
const { data } = await api.post("/auth/giris",
  { kullaniciAdi, sifre });

tokenYaz(data.token);         // cebine koy
setKullanici(data.kullanici); // “içeride kim var?”

// Sayfa yenilenince: kart hâlâ geçerli mi?
api.get("/auth/ben")
        `}
        dene={[
          "Giriş yap ve sayfayı yenile (F5): hâlâ içeridesin. Proje 10'da atılıyordun.",
          "F12 → Application → Local Storage'da token'ı bul.",
          "Token'dan bir harf değiştirip yenile: sunucu kartı tanımaz, çıkış yapılır.",
        ]}
        sonuc="Şifre bir kez gönderilir, sonraki isteklerde sadece token gider."
      >
        <Link to="/giris">Giriş sayfasına git</Link>
      </Ornek>

      <Ornek
        no="3"
        baslik="Kart kime ait? Notlarım"
        dosya="Notlar.jsx"
        hayattan="Dolap odasındaki görevli kartına bakar ve senin dolabını açar. “Ben 5 numarayım” demen dikkate alınmaz."
        kod={`
api.get("/notlar?kullaniciId=5")
// ✗ numarayı herkes değiştirebilir

api.get("/notlar")
// ✓ sunucu kim olduğunu token'dan okur
        `}
        dene={[
          "“ayse” ile gir ve bir not ekle.",
          "Çıkış yap, “admin” ile gir: Ayşe'nin notunu göremezsin.",
        ]}
        sonuc="Kim olduğunu React söylemez, sunucu token'dan okur."
      >
        <Link to="/notlar">Notlarım'a git</Link>
      </Ornek>

      <Ornek
        no="4"
        baslik="Rol kontrolü: sadece yönetici"
        dosya="KorumaliRota.jsx"
        hayattan="Görevli sırayla sorar: Kart kontrol ediliyor mu? Kartın var mı? Bu kata yetiyor mu?"
        kod={`
if (yukleniyor) return <p>Kontrol...</p>;

if (!kullanici)
  return <Navigate to="/giris" />;

if (rol && kullanici.rol !== rol)
  return <Navigate to="/yetkisiz" />;

return <Outlet />;   // ✓ buyur geç
        `}
        dene={[
          "“ayse” ile girip bağlantıya bas: yetkisiz sayfası açılır.",
          "“admin” ile girip tekrar bas: rapor gelir.",
        ]}
        sonuc="Ekrandaki kontrol kolaylık içindir. Asıl kapı, API'deki [Authorize] satırıdır."
      >
        <Link to="/admin">Admin raporuna git</Link>
      </Ornek>

      <Sorular liste={[
        { soru: "Her sayfada isteğe token eklemeyi unutmamak için ne yaptık?", cevap: "İstek interceptor'u yazdık. Bütün istekler oradan geçtiği için token kendiliğinden eklenir." },
        { soru: "Menüde admin bağlantısını gizlemek yeterli koruma mı?", cevap: "Hayır. Adres elle yazılabilir, tarayıcıdaki kod değiştirilebilir. Koruma sunucuda olmalı (4. örnek)." },
        { soru: "Çıkış yaparken sunucuya istek atmak gerekiyor mu?", cevap: "Bu projede gerekmiyor. Token'ı silince artık hiçbir isteğe eklenmez." },
      ]} />
    </div>
  );
}

export default KonuAnlatimi;
