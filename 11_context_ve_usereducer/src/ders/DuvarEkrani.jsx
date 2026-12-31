/**
 * DuvarEkrani — bilgiyi elden ele taşımak ile duvardaki ekrana yazmak arasındaki fark
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var.
 */
import { useState } from "react";
import "./sahne.css";

const KATLAR = [
  { ad: "App", props: "Bilgi burada. sepet={sepet} ile aşağı verir.", context: "Bilgiyi duvardaki ekrana yazar (Provider)." },
  { ad: "Sayfa", props: "Kullanmıyor ama iletmek zorunda.", context: "Haberi bile yok." },
  { ad: "Vitrin", props: "Kullanmıyor ama iletmek zorunda.", context: "Haberi bile yok." },
  { ad: "UrunKarti", props: "Sonunda bilgiyi kullanan.", context: "Başını kaldırıp ekrana bakar (useContext)." },
];

function DuvarEkrani() {
  const [yol, setYol] = useState("props");

  return (
    <div className="banka">
      <div>
        <button className={yol === "props" ? "secili" : ""} onClick={() => setYol("props")}>Elden ele: props</button>
        <button className={yol === "context" ? "secili" : ""} onClick={() => setYol("context")}>Duvardaki ekran: Context</button>
      </div>

      {yol === "context" && <div className="ekran duvar">📺 sepet: 3 ürün</div>}

      <div className="katlar" aria-live="polite">
        {KATLAR.map((k, i) => {
          const tasiyor = yol === "props" || i === 0 || i === KATLAR.length - 1;
          return (
            <div key={k.ad} className={tasiyor ? "durak acik" : "durak"} style={{ "--kat": i }}>
              <code>{`<${k.ad}>`}</code>
              <small>{k[yol]}</small>
            </div>
          );
        })}
      </div>

      <p>
        {yol === "props"
          ? "4 component de bu bilgiyle uğraşıyor, ikisi boşuna. Araya yeni bir component girerse o da taşımak zorunda."
          : "Sadece yazan ve okuyan uğraşıyor. Aradakiler değişse de kod bozulmaz."}
      </p>
    </div>
  );
}

export default DuvarEkrani;
