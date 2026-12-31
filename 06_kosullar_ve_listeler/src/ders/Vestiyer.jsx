/**
 * Vestiyer — map, filter, koşul ve key'i tek bir askıda gösterir
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var. Ama bu dersin konularını kullanıyor.
 */
import { useState } from "react";
import "./sahne.css";

const MONTLAR = [
  { no: 11, sahibi: "Ayşe", renk: "siyah" },
  { no: 12, sahibi: "Fatih", renk: "kırmızı" },
  { no: 13, sahibi: "Ercan", renk: "siyah" },
  { no: 14, sahibi: "Onur", renk: "mavi" },
];

function Vestiyer() {
  const [montlar, setMontlar] = useState(MONTLAR);
  const [sadeceSiyah, setSadeceSiyah] = useState(false);

  const gorunen = sadeceSiyah ? montlar.filter(m => m.renk === "siyah") : montlar;

  return (
    <div className="vestiyer">
      <div className="aski" aria-live="polite">
        {gorunen.length === 0
          ? <p>Askı boş.</p>
          : gorunen.map((m, sira) => (
            <div key={m.no} className="mont">
              <span className={`mont-kumas ${m.renk}`}>🧥</span>
              <strong>{m.sahibi}</strong>
              <small>numara: {m.no}</small>
              <small className="soluk">sıra: {sira}</small>
            </div>
          ))}
      </div>

      <div className="vestiyer-butonlar">
        <button className={sadeceSiyah ? "secili" : ""} onClick={() => setSadeceSiyah(!sadeceSiyah)}>
          {sadeceSiyah ? "Hepsini göster" : "Sadece siyahlar"}
        </button>
        <button disabled={gorunen.length === 0} onClick={() => setMontlar(montlar.filter(m => m.no !== gorunen[0].no))}>
          Baştaki montu ver
        </button>
        <button onClick={() => { setMontlar(MONTLAR); setSadeceSiyah(false); }}>Baştan başla</button>
      </div>

      <div className="ekran">
        {sadeceSiyah ? 'montlar.filter(m => m.renk === "siyah")' : "montlar"}
        {".map(m => <Mont key={m.no} />)   // " + gorunen.length + " mont çizildi"}
      </div>
      <p className="soluk">
        Baştaki mont gidince herkesin sırası değişir ama numarası aynı kalır.
        React'in montları karıştırmaması için key olarak numara verilir, sıra değil.
      </p>
    </div>
  );
}

export default Vestiyer;
