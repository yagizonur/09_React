/**
 * UstBar — Hiç props almadığı halde sepet adedini ve temayı biliyor.
 *
 * App.jsx'e bakın: <UstBar /> — tek bir props bile verilmemiş.
 * Context sayesinde ihtiyaç duyduğu veriyi kendisi "çekiyor".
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
