/**
 * ALIŞTIRMA: Kullanıcı arama kutusu yazın. Her harfte değil, yazmayı bıraktıktan 500 ms sonra
 * API'ye istek atsın. İpucu: kendi useDebounce hook'unuzu yazın, sonra useFetch ile birleştirin.
 *
 * GERÇEK HAYATTAN
 *   Müşteri telefonda isim söylüyor: "Le... Lean... Leanne." Muhasebeci her hecede arşive koşmaz;
 *   müşterinin sözü bitince BİR KEZ gider.
 *     Müşterinin sözü        → arama
 *     Bitmesini beklemek     → useDebounce
 *     Arşive gitmek          → useFetch
 *
 * KODDA: birinin çıktısı diğerinin girdisi olur
 *   arama            → her harfte değişir (input bunu gösterir)
 *      ↓ useDebounce
 *   gecikmeliArama   → yazma durduktan 500 ms sonra değişir
 *      ↓ useFetch
 *   veri             → adres değiştiği için yeni istek atılır, sonuç gelir
 *
 * F12 → Network sekmesini açıp hızlıca bir isim yazın: her harf için değil, tek istek gider.
 */

import { useState } from "react";
import { useDebounce } from "../hooks/useDebounce.js";
import { useFetch } from "../hooks/useFetch.js";

function CanliArama() {
    const [arama, setArama] = useState("");
    const gecikmeliArama = useDebounce(arama, 500);
    // encodeURIComponent: boşluk, &, ş gibi karakterleri adreste kullanılabilecek hale çevirir.
    const { veri, yukleniyor, hata } = useFetch(
        `https://jsonplaceholder.typicode.com/users?q=${encodeURIComponent(gecikmeliArama)}`
    );

    // Test API'sinin araması yalnızca isimle sınırlı değildir; bu yüzden gelen listeyi
    // burada bir de isme göre süzüyoruz.
    //   veri ?? []  → veri henüz gelmediyse (null) boş dizi kullan, yoksa .filter hata verir
    //   toLocaleLowerCase("tr") → Türkçe küçük harf: "I" → "ı", "İ" → "i"
    const sonuc = (veri ?? []).filter((k) =>
        k.name.toLocaleLowerCase("tr").includes(gecikmeliArama.toLocaleLowerCase("tr"))
    );

    return (
        <div>
            <input value={arama} onChange={(e) => setArama(e.target.value)} placeholder="İsim yazın (ör. Leanne)" />
            <p className="soluk">
                Yazılan: <code>{arama || "—"}</code> · Aranan (500 ms sonra): <code>{gecikmeliArama || "—"}</code>
            </p>
            {yukleniyor && <p className="yukleniyor">Aranıyor...</p>}
            {hata && <p className="hata">Hata: {hata}</p>}
            {!yukleniyor && (
                <ul>
                    {sonuc.map((k) => <li key={k.id}>{k.name}</li>)}
                    {sonuc.length === 0 && <li className="soluk">Sonuç yok</li>}
                </ul>
            )}
        </div>
    );
}

export default CanliArama;
