/**
 * MasaSiparisi — veri çekerken ekranda ve state'lerde olanları adım adım gösterir
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var. Gerçek istek atmaz.
 */
import AdimAdim from "./AdimAdim.jsx";
import "./sahne.css";

const ADIMLAR = [
  { hayatta: "Masaya oturdun, tabak boş.", kodda: "İlk çizim. yukleniyor = true olduğu için “Yükleniyor...” görünür." },
  { hayatta: "Siparişi verdin.", kodda: "Ekran çizildikten sonra useEffect çalışır, fetch isteği gider." },
  { hayatta: "Yemek geldi.", kodda: "setKullanicilar(veri) ve setYukleniyor(false): ekran yenilenir." },
  { hayatta: "Aynı yemeği tekrar istemedin.", kodda: "Ekran yenilendi ama [] sayesinde useEffect yeniden çalışmadı." },
];

function MasaSiparisi() {
  return (
    <AdimAdim adimlar={ADIMLAR} baslat="Masaya otur">
      {adim => (
        <>
          <div className="masa">
            <span className="tabak">{adim === 0 ? "🪑" : adim < 3 ? "🍽️" : "🍝"}</span>
            <strong>{adim === 0 ? "Masa boş" : adim < 3 ? "Yükleniyor..." : "Afiyet olsun!"}</strong>
          </div>
          <div className="ekran masa-state">
            {`yukleniyor   = ${adim >= 3 ? "false" : "true"}\nkullanicilar = ${adim >= 3 ? "[10 kişi]" : "[]"}\ngiden istek  : ${adim >= 2 ? 1 : 0}`}
          </div>
        </>
      )}
    </AdimAdim>
  );
}

export default MasaSiparisi;
