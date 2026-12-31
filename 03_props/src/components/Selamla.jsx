/**
 * Selamla — props almanın iki yolu ve varsayılan değer
 *
 * GERÇEK HAYATTAN
 *   Kahveci bardakta ne yazıyorsa onu okur: "isim: Fatih, yaş: 21".
 *   Boy yazılmamışsa sormaz, "orta boy" kabul eder. İşte bu, VARSAYILAN DEĞERDİR.
 *
 * KODDA
 *   App.jsx <Selamla isim="Fatih" yas={21} /> yazınca React şunu çağırır:
 *     Selamla({ isim: "Fatih", yas: 21 })
 *
 *   YOL 1 — Bardağı eline alıp her seferinde üzerinden okumak:
 *     function Selamla(props) { ... props.isim ... props.yas ... }
 *
 *   YOL 2 — Yazanları baştan ayrı değişkenlere almak (STANDART YOL, aşağıda kullanılan):
 *     function Selamla({ isim, yas }) { ... isim ... yas ... }
 *     Buna destructuring denir (01_javascript, konu 4).
 *
 *   VARSAYILAN DEĞER: { yas = 18 } → yas gönderilmezse 18 kabul edilir.
 *     C#'taki karşılığı:  void Selamla(string isim, int yas = 18)
 */

function Selamla({isim, yas = 18}){
    return(
        <p>
            Merhaba <strong>{isim}</strong>, {yas} yaşındasın.
        </p>
    );
}

// YANLIŞ: component'in içinde gelen props'a yeni değer verilmez. Şöyle bir satır yazma:
//   isim = "Veli";
// Zamanla değişmesi gereken bir değer varsa onu state'te tutarız (Proje 4).

export default Selamla;