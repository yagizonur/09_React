/**
 * ÖNCEKİ DEĞERE GÖRE GÜNCELLEME: setSayi(onceki => onceki + 1)
 *
 * GERÇEK HAYATTAN
 *   Skor 0. Görevliye art arda üç not gidiyor:
 *     "Skoru 1 YAP"     "Skoru 1 YAP"     "Skoru 1 YAP"      → sonuç 1
 *     "Skoru 1 ARTIR"   "Skoru 1 ARTIR"   "Skoru 1 ARTIR"    → sonuç 3
 *
 * KODDA
 *   DEĞER vermek = "şunu yap". sayi bu çizimde hep 0 olduğu için (AnlikDeger.jsx) üç satır da aynıdır:
 *     setSayi(sayi + 1);   // "1 yap"
 *     setSayi(sayi + 1);   // "1 yap"
 *     setSayi(sayi + 1);   // "1 yap"  → sonuç 1
 *
 *   FONKSİYON vermek = "şu kadar artır". React sırayla çalıştırır, her birine son değeri verir:
 *     setSayi(onceki => onceki + 1);   // 0 → 1
 *     setSayi(onceki => onceki + 1);   // 1 → 2
 *     setSayi(onceki => onceki + 1);   // 2 → 3
 *
 * KURAL: Yeni değer ESKİ değere dayanıyorsa fonksiyonlu yazım daha güvenlidir.
 *   Bir tıklamada tek güncelleme varsa setSayi(sayi + 1) de doğru çalışır.
 */
import { useState } from "react";

function UcKezArtir() {
  const [sayi, setSayi] = useState(0);

  function yanlisUcArtir() {
    setSayi(sayi + 1);
    setSayi(sayi + 1);
    setSayi(sayi + 1);
  }

  function dogruUcArtir() {
    setSayi(onceki => onceki + 1);
    setSayi(onceki => onceki + 1);
    setSayi(onceki => onceki + 1);
  }

  return (
    <div>
      <p style={{ fontSize: 28, fontWeight: 700, margin: "0 0 8px" }}>{sayi}</p>
      <button onClick={yanlisUcArtir}>+3 (yanlış yol: sadece 1 artar)</button>
      <button onClick={dogruUcArtir}>+3 (doğru yol)</button>
      <button onClick={() => setSayi(0)}>Sıfırla</button>
    </div>
  );
}

export default UcKezArtir;