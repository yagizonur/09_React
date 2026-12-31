/**
 * SkorTabelasi — state'in nasıl çalıştığını adım adım gösteren canlı anlatım
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var. Ama kendisi de state kullanıyor:
 *   gol  → tamamlanmış gol sayısı
 *   adim → şu an anlatılan adım (0 = henüz gol yok, 4 = tabela yenilendi)
 *
 * Defterdeki ve tabeladaki sayı ayrıca saklanmaz; ikisi de bu iki bilgiden HESAPLANIR.
 */
import { useState } from "react";
import "./sahne.css";

const ADIMLAR = [
  { hayatta: "Gol oldu!", kodda: "Kullanıcı butona bastı, onClick çalıştı." },
  { hayatta: "Görevliye haber verildi.", kodda: "setSayi(…) çağrıldı. Ekran henüz değişmedi." },
  { hayatta: "Görevli yeni skoru defterine yazdı.", kodda: "React yeni değeri sakladı." },
  { hayatta: "Tabela yenilendi.", kodda: "Component baştan çalıştı, yeni değer ekranda." },
];

function SkorTabelasi() {
  const [gol, setGol] = useState(0);
  const [adim, setAdim] = useState(0);

  const defter = adim >= 3 ? gol + 1 : gol;  // 3. adımda deftere yazılır
  const tabela = adim >= 4 ? gol + 1 : gol;  // 4. adımda tabela yenilenir

  function ilerle() {
    if (adim === 4) {
      setGol(gol + 1); // Bu gol tamamlandı, yenisi başlıyor
      setAdim(1);
    } else {
      setAdim(adim + 1);
    }
  }

  function basaDon() {
    setGol(0);
    setAdim(0);
  }

  const butonYazisi = adim === 0 ? "Gol at" : adim === 4 ? "Bir gol daha at" : "Sonraki adım";

  return (
    <div className="anlatim">
      <div className="sahne">
        <div className="tabela" aria-live="polite">
          <span className="tabela-ad">Tabela (ekran)</span>
          {/* key değişince React bu elemanı yeniden oluşturur, böylece animasyon tekrar oynar */}
          <span key={tabela} className="tabela-skor">{tabela}</span>
        </div>
        <p className={defter !== tabela ? "defter farkli" : "defter"}>
          React'in defteri: <code>sayi = {defter}</code>
        </p>
        <button className="secili" onClick={ilerle}>{butonYazisi}</button>
        <button onClick={basaDon} disabled={adim === 0}>Başa dön</button>
      </div>

      <ol className="adimlar">
        {ADIMLAR.map((a, i) => (
          <li key={a.hayatta} className={i + 1 === adim ? "simdi" : i + 1 < adim ? "gecti" : ""}>
            <strong>{a.hayatta}</strong>
            <span>{a.kodda}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default SkorTabelasi;
