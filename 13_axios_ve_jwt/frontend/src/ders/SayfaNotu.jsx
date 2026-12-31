/**
 * SayfaNotu — açılan sayfada hangi konunun çalıştığını anlatan not
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var.
 * Layout'ta durur; adrese bakıp o sayfanın notunu gösterir. Sayfa değişince en üste kaydırır.
 */
import { useEffect } from "react";
import { Link, useLocation } from "react-router";
import "./sahne.css";

const NOTLAR = {
  "/giris": { dosya: "Giris.jsx, AuthContext.jsx", yazi: "Danışmadasın. Doğru şifreyle giriş yapınca sunucu bir kart (token) verir ve kart tarayıcıda saklanır. Test kullanıcıları: ayse / Ayse123. ve admin / Admin123." },
  "/notlar": { dosya: "Notlar.jsx", yazi: "Bu sayfanın kodunda token hiç geçmiyor. Her isteğe kartı ekleyen istemci.js'tir. Kimin notlarının geleceğini de sunucu karttan okur." },
  "/admin": { dosya: "AdminRaporu.jsx", yazi: "Bu kapı iki kez kontrol edildi: önce ekranda (KorumaliRota), sonra sunucuda ([Authorize]). Asıl koruma ikincisidir." },
  "/yetkisiz": { dosya: "Yetkisiz.jsx", yazi: "Kartın geçerli ama bu kata yetmiyor. 401 “kimsin?”, 403 “kim olduğunu biliyorum ama giremezsin” demektir." },
};

function SayfaNotu() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const not = NOTLAR[pathname];
  if (!not) return null; // Anasayfada konu anlatımının tamamı var

  return (
    <aside className="sayfa-notu">
      <p><strong>Burada ne oluyor?</strong> {not.yazi}</p>
      <p><code>{not.dosya}</code> <Link to="/">Derse dön</Link></p>
    </aside>
  );
}

export default SayfaNotu;
