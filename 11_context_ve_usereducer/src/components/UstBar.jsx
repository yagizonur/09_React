/**
 * UstBar — Hiç props almadığı halde sepet adedini ve temayı biliyor.
 *
 * GERÇEK HAYATTAN
 *   Bankada kuru öğrenmek için kimseye sormazsın, başını kaldırıp duvardaki ekrana bakarsın.
 *
 * KODDA
 *   App.jsx'te <UstBar /> yazıyor, tek bir prop bile yok. İhtiyacı olanı kendisi alıyor:
 *     useSepet()  → adet, toplam
 *     useTema()   → koyu, temaDegistir
 */

import { useSepet } from "../context/SepetContext.jsx";
import { useTema } from "../context/TemaContext.jsx";
import { tl } from "../data/urunler.js";

function UstBar() {
    const { adet, toplam } = useSepet();
    const { koyu, temaDegistir } = useTema();

    return (
        <div className="ust-bar">
            <strong>🛍️ Mini Mağaza</strong>
            <span className="bosluk" />
            <button onClick={temaDegistir}>{koyu ? "☀️ Açık tema" : "🌙 Koyu tema"}</button>
            <span className="rozet yesil">🛒 {adet} ürün · {tl(toplam)}</span>
        </div>
    );
}

export default UstBar;
