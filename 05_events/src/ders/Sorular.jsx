/**
 * Sorular — "Kendini dene" bölümü: soruya tıklayınca cevabı açılır
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var.
 * liste → [{ soru: "...", cevap: "..." }, ...]
 */
function Sorular({ liste }) {
  return (
    <section className="konu">
      <h2>Kendini dene</h2>
      <p>Önce cevabı düşün, sonra soruya tıkla.</p>
      {liste.map(s => (
        <details key={s.soru} className="soru">
          <summary>{s.soru}</summary>
          <p>{s.cevap}</p>
        </details>
      ))}
    </section>
  );
}

export default Sorular;
