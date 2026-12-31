/**
 * AdimAdim — bir olayı adım adım izleten ders parçası
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var.
 *
 * Props:
 *   adimlar   → [{ hayatta: "...", kodda: "..." }, ...]
 *   baslat    → ilk butonun yazısı
 *   children  → o anki adımı alıp resmi çizen fonksiyon: {(adim) => ...}  (0 = henüz başlamadı)
 */
import { useState } from "react";

function AdimAdim({ adimlar, baslat, children }) {
  const [adim, setAdim] = useState(0);
  const bitti = adim === adimlar.length;

  return (
    <div className="anlatim">
      <div className="sahne">
        <div aria-live="polite">{children(adim)}</div>
        <div className="sahne-butonlar">
          <button className="secili" onClick={() => setAdim(bitti ? 0 : adim + 1)}>
            {adim === 0 ? baslat : bitti ? "Baştan izle" : "Sonraki adım"}
          </button>
        </div>
      </div>

      <ol className="adimlar">
        {adimlar.map((a, i) => (
          <li key={a.hayatta} className={i + 1 === adim ? "simdi" : i + 1 < adim ? "gecti" : ""}>
            <strong>{a.hayatta}</strong>
            <span>{a.kodda}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default AdimAdim;
