/**
 * BinaPlani — <Link> ile <a href> arasındaki farkı bir binada gezerek gösterir
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var. Buradaki geçişler taklittir;
 * gerçek sayfa geçişlerini alttaki örneklerde deneyeceksin.
 */
import { useState } from "react";
import "./sahne.css";

const ODALAR = [
  { adres: "/", ad: "Giriş salonu" },
  { adres: "/urunler", ad: "Ürünler odası" },
  { adres: "/hakkinda", ad: "Hakkında odası" },
];

function BinaPlani() {
  const [link, setLink] = useState(true);
  const [oda, setOda] = useState("/");
  const [canta, setCanta] = useState(0);     // Elindeki eşya = sayfadaki state
  const [yukleme, setYukleme] = useState(1); // Binaya kaç kez girildi = sayfa kaç kez yüklendi

  function git(adres) {
    setOda(adres);
    if (!link) {
      setYukleme(yukleme + 1);
      setCanta(0);
    }
  }

  return (
    <div className="bina">
      <div>
        <button className={link ? "secili" : ""} onClick={() => setLink(true)}>Koridordan geç: {"<Link>"}</button>
        <button className={link ? "" : "secili"} onClick={() => setLink(false)}>Sokaktan dolaş: {"<a href>"}</button>
      </div>

      <div className="ekran" aria-live="polite">{`site.com${oda}`}</div>

      <div className="odalar">
        {ODALAR.map(o => (
          <button key={o.adres} className={o.adres === oda ? "durak acik" : "durak"} onClick={() => git(o.adres)}>
            {o.ad}
            <small>{o.adres === oda ? "🚶 buradasın" : o.adres}</small>
          </button>
        ))}
      </div>

      <div>
        <button onClick={() => setCanta(canta + 1)}>Çantana eşya koy</button>
        <span className="rozet yesil">Çantada {canta} eşya (state)</span>{" "}
        <span className={yukleme > 1 ? "rozet kirmizi" : "rozet"}>Sayfa {yukleme} kez yüklendi</span>
      </div>
      <p className="soluk">
        {link
          ? "Çantana birkaç eşya koyup oda değiştir: çantan seninle gelir."
          : "Şimdi oda değiştir: binadan çıkıp yeniden girdiğin için çantan boşalır."}
      </p>
    </div>
  );
}

export default BinaPlani;
