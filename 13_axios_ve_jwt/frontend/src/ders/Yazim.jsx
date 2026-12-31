/**
 * Yazim — bir kod satırının parçalarını renklerle açıklayan kutu
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var.
 *
 * Props:
 *   kod      → açıklanacak kod
 *   parcalar → [{ ad: "kodda geçen parça", aciklama: "..." }, ...]  (koddaki sırasıyla)
 */
function Yazim({ kod, parcalar }) {
  // Kodu parçalara böl: açıklanacak yerler renkli, aradakiler düz yazılır.
  const cikti = [];
  let kalan = kod;
  parcalar.forEach((p, i) => {
    const yer = kalan.indexOf(p.ad);
    if (yer === -1) return;
    cikti.push(kalan.slice(0, yer), <span key={p.ad} className={`p-${i + 1}`}>{p.ad}</span>);
    kalan = kalan.slice(yer + p.ad.length);
  });
  cikti.push(kalan);

  return (
    <div className="yazim">
      <code>{cikti}</code>
      <dl>
        {parcalar.map((p, i) => (
          <div key={p.ad}>
            <dt className={`p-${i + 1}`}>{p.ad}</dt>
            <dd>{p.aciklama}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default Yazim;
