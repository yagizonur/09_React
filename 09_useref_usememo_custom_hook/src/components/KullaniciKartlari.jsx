/**
 * KullaniciKartlari — useFetch custom hook'unun kullanımı
 *
 * GERÇEK HAYATTAN
 *   Her müşteri için baştan dilekçe yazmak yerine hazır formu alır, sadece adı doldurursun.
 *   Hazır form useFetch, doldurduğun boşluk ise adrestir.
 *
 * KODDA
 *   Proje 8'deki KullaniciListesi ile karşılaştırın: orada 3 state + 1 useEffect vardı, burada tek satır.
 *
 *   "Kullanıcı 3"e bas → setId(3) → yeniden çizim → adres ".../users/3" olur
 *   → useFetch adresin değiştiğini görür ve yeni isteği kendisi atar
 */

import { useState } from "react";
import { useFetch } from "../hooks/useFetch.js";

function KullaniciKartlari() {
    const [id, setId] = useState(1);
    const { veri, yukleniyor, hata } = useFetch(`https://jsonplaceholder.typicode.com/users/${id}`);

    return (
        <div>
            {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} className={n === id ? "secili" : ""} onClick={() => setId(n)}>
                    Kullanıcı {n}
                </button>
            ))}

            {yukleniyor && <p className="yukleniyor">Yükleniyor...</p>}
            {hata && <p className="hata">Hata: {hata}</p>}
            {!yukleniyor && !hata && veri && (
                <div className="kart">
                    <h3>{veri.name}</h3>
                    <p className="soluk">{veri.email} · {veri.address.city}</p>
                    <span className="rozet">{veri.company.name}</span>
                </div>
            )}
        </div>
    );
}

export default KullaniciKartlari;
