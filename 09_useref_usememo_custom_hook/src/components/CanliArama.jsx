/**
 * ALIŞTIRMA: Kullanıcı arama kutusu yazın. Her harfte değil, yazmayı bıraktıktan 500 ms sonra
 * API'ye istek atsın. İpucu: kendi useDebounce hook'unuzu yazın, sonra useFetch ile birleştirin.
 *
 * ÇÖZÜM: İki custom hook'u art arda kullanıyoruz. Hook'lar LEGO gibi birleşir.
 * F12 → Network sekmesinde hızlı yazınca sadece EN SON istek gittiğini görün.
 */

import { useState } from "react";
import { useDebounce } from "../hooks/useDebounce.js";
import { useFetch } from "../hooks/useFetch.js";

function CanliArama() {
    const [arama, setArama] = useState("");
    const gecikmeliArama = useDebounce(arama, 500);
    const { veri, yukleniyor, hata } = useFetch(
        `https://jsonplaceholder.typicode.com/users?q=${encodeURIComponent(gecikmeliArama)}`
    );

    // Test API'si "q" ile tüm alanlarda arar; sadece isme göre göstermek için tarayıcıda da süzüyoruz.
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
