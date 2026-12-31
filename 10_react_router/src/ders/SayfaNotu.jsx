/**
 * SayfaNotu — açılan sayfada hangi konunun çalıştığını anlatan not
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var.
 * Layout'ta durur; adrese bakıp o sayfanın notunu gösterir. Sayfa değişince en üste kaydırır.
 */
import { useEffect } from "react";
import { Link, useLocation } from "react-router";
import "./sahne.css";

function notBul(adres) {
  if (adres === "/urunler") return { dosya: "Urunler.jsx", yazi: "Bir kategoriye bas ve adres çubuğuna bak: seçim ?kategori=... olarak adrese yazılır. Sayfayı yenile, seçim durur." };
  if (adres.startsWith("/urunler/")) return { dosya: "UrunDetay.jsx", yazi: "Tek bir sayfa var, hangi ürünün gösterileceğini adresteki numara söylüyor (useParams). Adresteki numarayı elle değiştirip dene." };
  if (adres === "/hakkinda") return { dosya: "Hakkinda.jsx", yazi: "Adres değişti ama sayfa yenilenmedi. Menü ve başlık aynı kaldı, sadece bu kutunun içi değişti (Outlet)." };
  if (adres === "/giris") return { dosya: "Giris.jsx", yazi: "Burası danışma masası. Bir isim yazıp gir: alttaki adrese kod seni kendisi götürür (useNavigate)." };
  if (adres === "/panel") return { dosya: "Panel.jsx", yazi: "Kapıdaki görevli (KorumaliRota) seni tanıdı ve içeri aldı. Çıkış'a basınca yeniden danışmaya gidersin." };
  return { dosya: "SayfaBulunamadi.jsx", yazi: "Bu numarada bir oda yok. path=\"*\" yazan rota, eşleşmeyen bütün adresleri yakalar." };
}

function SayfaNotu() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (pathname === "/") return null; // Anasayfada konu anlatımının tamamı var

  const not = notBul(pathname);
  return (
    <aside className="sayfa-notu">
      <p><strong>Burada ne oluyor?</strong> {not.yazi}</p>
      <p><code>{not.dosya}</code> <Link to="/">Derse dön</Link></p>
    </aside>
  );
}

export default SayfaNotu;
