/**
 * PanoVeCep — state ile ref arasındaki farkı yan yana denetir
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var. Ama gerçek state ve gerçek ref kullanıyor.
 *
 * Ref'e yazmak ekranı yenilemez; bu yüzden cepteki değer ancak pano değişince ekranda görünür.
 */
import { useState, useRef } from "react";
import "./sahne.css";

function PanoVeCep() {
  const cep = useRef(0);
  // gorunenCep: ekran son yenilendiğinde cepte ne vardı?
  const [ekran, setEkran] = useState({ pano: 0, gorunenCep: 0, cizim: 1 });

  function panoyaYaz() {
    setEkran({ pano: ekran.pano + 1, gorunenCep: cep.current, cizim: ekran.cizim + 1 });
  }

  function cebeYaz() {
    cep.current = cep.current + 1;
    console.log("Cepteki gerçek değer:", cep.current);
  }

  return (
    <div className="pano-cep">
      <div className="pano">
        <small>Duvardaki pano (state)</small>
        <span className="buyuk-sayi">{ekran.pano}</span>
        <button onClick={panoyaYaz}>Panoya yaz: +1</button>
      </div>
      <div className="cep">
        <small>Cebindeki kâğıt (ref)</small>
        <span className="buyuk-sayi">{ekran.gorunenCep}</span>
        <button onClick={cebeYaz}>Kâğıda yaz: +1</button>
      </div>
      <p>
        <strong>Dene:</strong> Önce kâğıda 3 kez yaz. Ekranda hiçbir şey değişmez, çünkü kimseye haber verilmedi
        (gerçek değeri F12 → Console'da görürsün). Sonra panoya yaz: ekran yenilenir, kâğıttaki sayı da bir anda görünür.
      </p>
      <p className="soluk" aria-live="polite">Ekran {ekran.cizim} kez çizildi.</p>
    </div>
  );
}

export default PanoVeCep;
