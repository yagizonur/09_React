/**
 * BardakYaz — props'u değiştirdikçe aynı component'in nasıl farklı göründüğünü gösterir
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var. useState'i Proje 4'te göreceksin.
 */
import { useState } from "react";
import "./sahne.css";

// Tek bir bardak tasarımı. Üzerinde ne yazacağını props söylüyor.
function Bardak({ isim, boy }) {
  return (
    <div className={`bardak ${boy}`}>
      <strong>{isim || "?"}</strong>
      <span>{boy}</span>
    </div>
  );
}

function BardakYaz() {
  const [isim, setIsim] = useState("Fatih");
  const [boy, setBoy] = useState("büyük");

  return (
    <div className="anlatim">
      <div className="sahne tezgah">
        <Bardak isim={isim} boy={boy} />
        <Bardak isim="Onur" boy="küçük" />
      </div>

      <div>
        <p className="kasiyer"><strong>Kasiyer sensin.</strong> İlk bardağa ne yazılsın?</p>
        <input value={isim} onChange={e => setIsim(e.target.value)} maxLength={10} aria-label="Bardaktaki isim" />
        {["küçük", "orta", "büyük"].map(b => (
          <button key={b} className={b === boy ? "secili" : ""} onClick={() => setBoy(b)}>{b}</button>
        ))}
        <div className="ekran" aria-live="polite">
          {`<Bardak isim="`}<b>{isim}</b>{`" boy="`}<b>{boy}</b>{`" />\n<Bardak isim="Onur" boy="küçük" />`}
        </div>
        <p className="soluk">Bardağın kodu hiç değişmedi. Değişen sadece üzerine yazılanlar, yani props.</p>
      </div>
    </div>
  );
}

export default BardakYaz;
