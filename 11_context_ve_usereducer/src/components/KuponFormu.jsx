/**
 * ALIŞTIRMA: Sepete kupon kodu desteği ekleyin. "INDIRIM10" %10, "OGRENCI20" %20 indirim yapsın.
 *            Geçersiz kodda kupon kaldırılsın.
 *
 * GERÇEK HAYATTAN
 *   Banka yeni bir işlem türü çıkardı. Müşterilere kural öğretilmez; memura yeni kural,
 *   gişeye yeni fiş eklenir, yeter.
 *
 * KODDA
 *   1) sepetReducer.js   → yeni kural: case "KUPON" (state'e "kupon" alanı eklendi)
 *   2) sepetReducer.js   → sepetOzeti() indirimi hesaplıyor
 *   3) SepetContext.jsx  → yeni fiş: kuponUygula(kod)
 *
 * Herkes "toplam"ı context'ten okuduğu için indirimli tutar her yerde kendiliğinden göründü.
 * (SepetPaneli'ne sadece kupon rozeti eklendi.)
 */

import { useState } from "react";
import { useSepet } from "../context/SepetContext.jsx";

function KuponFormu() {
    const { kupon, kuponUygula } = useSepet();
    const [kod, setKod] = useState("");
    // Form hiç gönderilmeden "Geçersiz kupon" yazmasın diye denenip denenmediğini tutuyoruz.
    const [denendi, setDenendi] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        kuponUygula(kod);
        setDenendi(true);
    }

    return (
        <form onSubmit={handleSubmit}>
            <input value={kod} onChange={(e) => setKod(e.target.value)} placeholder="INDIRIM10 veya OGRENCI20" />
            <button type="submit">Uygula</button>
            {kupon && <span className="rozet yesil">%{kupon.oran} indirim uygulandı</span>}
            {denendi && !kupon && <span className="rozet kirmizi">Geçersiz kupon</span>}
        </form>
    );
}

export default KuponFormu;
