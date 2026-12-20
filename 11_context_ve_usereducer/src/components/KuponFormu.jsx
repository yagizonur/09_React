/**
 * ALIŞTIRMA: Sepete kupon kodu desteği ekleyin. "INDIRIM10" %10, "OGRENCI20" %20 indirim yapsın.
 *            Geçersiz kodda kupon kaldırılsın.
 *
 * ÇÖZÜM — sadece 3 yere dokunduk:
 *   1) sepetReducer.js   → state'e "kupon" alanı ve case "KUPON" eklendi
 *   2) sepetReducer.js   → sepetOzeti() indirimi hesaplıyor
 *   3) SepetContext.jsx  → kuponUygula(kod) fonksiyonu yayınlandı
 * SepetPaneli ve UstBar hiç değişmeden yeni toplamı gösterdi. Reducer + Context'in gücü bu.
 */

import { useState } from "react";
import { useSepet } from "../context/SepetContext.jsx";

function KuponFormu() {
    const { kupon, kuponUygula } = useSepet();
    const [kod, setKod] = useState("");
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
