/**
 * Ornek — bir örneği konusuyla birlikte gösteren ders kartı
 *
 * Bu dosya dersin konusu değil, sayfayı düzenlemek için var. Proje 3'teki props ve children'ı kullanır.
 *
 * Props:
 *   no, baslik  → kartın başlığı
 *   dosya       → örneğin kodu hangi dosyada?
 *   hayattan    → günlük hayattan örnek
 *   kod         → ekranda gösterilecek kısa kod (satırda ✗ varsa kırmızı, ✓ varsa yeşil görünür)
 *   dene        → öğrencinin yapacağı adımlar (dizi)
 *   sonuc       → akılda kalması gereken tek cümle
 *   cozum       → true ise "Alıştırma çözümü" olarak gösterilir
 *   genis       → true ise canlı örnek kartın tamamına yayılır (tablo gibi geniş içerik için)
 *   children    → canlı örneğin kendisi
 */
function Ornek({ no, baslik, dosya, hayattan, kod, dene, sonuc, cozum = false, genis = false, children }) {
  return (
    <section className={cozum ? "ders-kart cozum" : "ders-kart"}>
      <header>
        <span className="ders-no">{no}</span>
        <h2>{baslik}</h2>
        <code>{dosya}</code>
      </header>

      <p className="hayattan"><strong>Gerçek hayattan:</strong> {hayattan}</p>

      <div className="ders-ikili">
        <div className="kod-alani">
          <h3>Kod</h3>
          <pre>
            {kod.trim().split("\n").map((satir, i) => (
              <KodSatiri key={i} satir={satir} />
            ))}
          </pre>
        </div>

        <div className="canli-alan">
          <h3>Şimdi dene</h3>
          <ol>
            {dene.map(d => <li key={d}>{d}</li>)}
          </ol>
          {children && !genis && <div className="canli">{children}</div>}
        </div>
      </div>

      {genis && <div className="canli genis">{children}</div>}

      <p className="sonuc"><strong>Aklında kalsın:</strong> {sonuc}</p>
    </section>
  );
}

// Satırı kod ve yorum olarak ikiye ayırır; yorum kısmı soluk görünür.
function KodSatiri({ satir }) {
  const yer = satir.search(/(?<!:)\/\//); // "https://" içindeki // yorum değildir
  const kod = yer === -1 ? satir : satir.slice(0, yer);
  const yorum = yer === -1 ? "" : satir.slice(yer);
  const renk = satir.includes("✗") ? "yanlis" : satir.includes("✓") ? "dogru" : "";

  return (
    <span className={`kod-satiri ${renk}`}>
      {kod}<span className="kod-yorum">{yorum}</span>{"\n"}
    </span>
  );
}

export default Ornek;
