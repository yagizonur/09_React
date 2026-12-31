/**
 * LegoEv — sayfanın component'lerden nasıl kurulduğunu adım adım gösterir
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var (içinde henüz görmediğin konular geçiyor).
 */
import AdimAdim from "./AdimAdim.jsx";
import "./sahne.css";

const PARCALAR = [
  { ad: "<Baslik />", renk: "lego-1", adim: 2 },
  { ad: "<Selamla />", renk: "lego-2", adim: 3 },
  { ad: "<Selamla />", renk: "lego-2", adim: 3 },
  { ad: "<AltBilgi />", renk: "lego-3", adim: 4 },
];

const ADIMLAR = [
  { hayatta: "Taban plakasını koydun.", kodda: "App component'i: içi henüz boş bir sayfa." },
  { hayatta: "Çatıyı taktın.", kodda: "<Baslik /> yazdın, başlık yerine geldi." },
  { hayatta: "Aynı pencereyi iki yere taktın.", kodda: "<Selamla /> iki kez yazıldı. Kodu ise tek." },
  { hayatta: "Kapıyı taktın, ev bitti.", kodda: "<AltBilgi /> eklendi. Bütün parçalar tek sayfa oldu." },
];

function LegoEv() {
  return (
    <AdimAdim adimlar={ADIMLAR} baslat="Kurmaya başla">
      {adim => (
        <div className="lego">
          {PARCALAR.filter(p => p.adim <= adim).map((p, i) => (
            <div key={i} className={`lego-parca ${p.renk}`}>{p.ad}</div>
          ))}
          <div className={adim > 0 ? "lego-taban" : "lego-taban bos"}>
            {adim > 0 ? "App (taban plakası)" : "Kutu kapalı"}
          </div>
        </div>
      )}
    </AdimAdim>
  );
}

export default LegoEv;
