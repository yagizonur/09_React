/**
 * SiparisDefteri — bir harf yazılınca olanları yavaş çekimde gösterir
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var.
 */
import AdimAdim from "./AdimAdim.jsx";
import "./sahne.css";

const ADIMLAR = [
  { hayatta: "“Ayran” dedin.", kodda: "Input'a yazdın. Input henüz eski değeri gösteriyor." },
  { hayatta: "Garson duydu.", kodda: "onChange çalıştı: e.target.value → \"Ayran\"" },
  { hayatta: "Deftere yazdı.", kodda: "setSiparis(\"Ayran\") ile state değişti." },
  { hayatta: "Defterden sana okudu.", kodda: "Yeniden çizim: input, value={siparis} ile defterdekini gösterir." },
];

function SiparisDefteri() {
  return (
    <AdimAdim adimlar={ADIMLAR} baslat="Sipariş ver: Ayran">
      {adim => (
        <div className="defter-sahne">
          <div className={adim === 1 || adim === 4 ? "durak acik" : "durak"}>
            <small>Ekrandaki input (value)</small>
            <span className="sahte-input">{adim >= 4 ? "Ayran" : ""}</span>
          </div>
          <div className="defter-ok">{adim === 2 ? "↓ “Ayran”" : adim === 4 ? "↑ “Ayran”" : "·"}</div>
          <div className={adim === 3 ? "durak acik" : "durak"}>
            <small>Garsonun defteri (state)</small>
            <code>siparis = "{adim >= 3 ? "Ayran" : ""}"</code>
          </div>
        </div>
      )}
    </AdimAdim>
  );
}

export default SiparisDefteri;
