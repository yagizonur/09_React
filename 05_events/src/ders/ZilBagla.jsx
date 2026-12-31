/**
 * ZilBagla — "fonksiyonu ver, çağırma" kuralını kapı ziliyle denetir
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var.
 * Yanlış bağlantıda olanları burada TAKLİT ediyoruz; gerçekten zilCal() yazsaydık sayfa hata verirdi.
 */
import { useState } from "react";
import "./sahne.css";

function ZilBagla() {
  const [baglanti, setBaglanti] = useState(null); // null → zil henüz takılmadı
  const [kayitlar, setKayitlar] = useState([]);
  const [calma, setCalma] = useState(0); // Kaç kez çaldı? Animasyonu yeniden başlatmak için

  function bagla(tur) {
    setBaglanti(tur);
    if (tur === "yanlis") {
      setCalma(calma + 1);
      setKayitlar(["Zil takılırken çaldı! Kapıda kimse yok."]);
    } else {
      setKayitlar(["Zil takıldı, sessiz. Birinin basmasını bekliyor."]);
    }
  }

  function bas() {
    if (baglanti === "dogru") {
      setCalma(calma + 1);
      setKayitlar([...kayitlar.slice(-3), "Zile basıldı → zilCal çalıştı. DING DONG!"]);
    } else {
      setKayitlar([...kayitlar.slice(-3), "Zile basıldı ama bir şey olmadı. Bağlı fonksiyon yok."]);
    }
  }

  return (
    <div className="anlatim">
      <div className="sahne">
        <button className="zil" onClick={bas} disabled={!baglanti} aria-label="Zile bas">
          <span key={calma} className={calma > 0 ? "zil-ikon caliyor" : "zil-ikon"}>🔔</span>
        </button>
        <p className="soluk">{baglanti ? "Şimdi zile bas" : "Önce zili bağla"}</p>
      </div>

      <div>
        <p className="zil-soru"><strong>Zili nasıl bağlayalım?</strong></p>
        <button className={baglanti === "dogru" ? "secili" : ""} onClick={() => bagla("dogru")}>
          <code>{"onClick={zilCal}"}</code>
        </button>
        <button className={baglanti === "yanlis" ? "secili" : ""} onClick={() => bagla("yanlis")}>
          <code>{"onClick={zilCal()}"}</code>
        </button>
        <div className="ekran zil-kayit" aria-live="polite">
          {kayitlar.length === 0 ? "Henüz bir şey olmadı." : kayitlar.join("\n")}
        </div>
      </div>
    </div>
  );
}

export default ZilBagla;
