/**
 * GiseFisi — "+" butonuna basılınca reducer'da olanları adım adım gösterir
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var. Gerçek kod: context/sepetReducer.js
 */
import AdimAdim from "./AdimAdim.jsx";

const ADIMLAR = [
  { hayatta: "Fişi doldurdun.", kodda: "Butona bastın: artir(1) çağrıldı." },
  { hayatta: "Fişi gişeye verdin.", kodda: "dispatch({ type: \"ARTIR\", id: 1 })" },
  { hayatta: "Memur kurala baktı, yeni hesabı yazdı.", kodda: "sepetReducer eski sepeti değiştirmeden yenisini döndürdü." },
  { hayatta: "Ekran yenilendi.", kodda: "Sepete bakan her component yeni adedi gösterdi." },
];

function GiseFisi() {
  return (
    <AdimAdim adimlar={ADIMLAR} baslat="+ butonuna bas">
      {adim => (
        <div style={{ display: "grid", gap: 10 }}>
          <div className={adim === 1 || adim === 2 ? "durak acik" : "durak"}>
            <small>Fiş (action)</small>
            <code>{adim >= 1 ? '{ type: "ARTIR", id: 1 }' : "boş"}</code>
          </div>
          <div className={adim === 3 ? "durak acik" : "durak"}>
            <small>Memur (reducer)</small>
            {adim >= 3 ? "adet: 2 → 3" : "bekliyor"}
          </div>
          <div className={adim === 4 ? "durak acik" : "durak"}>
            <small>Ekran</small>
            🎧 Kulaklık, {adim >= 4 ? 3 : 2} adet
          </div>
        </div>
      )}
    </AdimAdim>
  );
}

export default GiseFisi;
