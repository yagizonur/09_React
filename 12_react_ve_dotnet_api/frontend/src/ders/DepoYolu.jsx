/**
 * DepoYolu — "Ekle"ye basılınca isteğin geçtiği yolu adım adım gösterir
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var. Gerçek istek atmaz.
 */
import AdimAdim from "./AdimAdim.jsx";
import "./sahne.css";

const ADIMLAR = [
  { hayatta: "Müşteri istedi: “Bu ürünü ekleyin.”", kodda: "React: axios ile POST /api/urunler isteği gider.", yer: 0 },
  { hayatta: "Tezgâhtar isteği kontrol etti.", kodda: "Web API: ad boş mu, stok eksi mi? Kural bozuksa 400 döner.", yer: 1 },
  { hayatta: "Ürün depoya kondu.", kodda: "EF Core: Urunler tablosuna yeni satır yazılır, Id verilir.", yer: 2 },
  { hayatta: "Tezgâhtar “tamam” dedi.", kodda: "Web API: eklenen ürünü JSON olarak geri gönderir.", yer: 1 },
  { hayatta: "Müşteri kendi listesine yazdı.", kodda: "React: setUrunler([yeni, ...urunler]) ve tablo yenilenir.", yer: 0 },
];

const DURAKLAR = [
  { ikon: "🧍", ad: "Müşteri", teknik: "React · 5173" },
  { ikon: "🧑", ad: "Tezgâhtar", teknik: "Web API · 5000" },
  { ikon: "🏬", ad: "Depo", teknik: "SQL Server" },
];

function DepoYolu() {
  return (
    <AdimAdim adimlar={ADIMLAR} baslat="Ürün ekle">
      {adim => {
        const yer = adim === 0 ? -1 : ADIMLAR[adim - 1].yer;
        return (
          <div className="depo-yolu">
            {DURAKLAR.map((d, i) => (
              <div key={d.ad} className={i === yer ? "durak acik" : "durak"}>
                <span className="depo-ikon">{d.ikon}</span>
                <span><strong>{d.ad}</strong><small>{d.teknik}</small></span>
                <span className="depo-paket">{i === yer ? "📦" : ""}</span>
              </div>
            ))}
          </div>
        );
      }}
    </AdimAdim>
  );
}

export default DepoYolu;
