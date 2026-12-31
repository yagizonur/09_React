/**
 * Notlar — Korumalı bir API ile listeleme, ekleme ve silme
 *
 * GERÇEK HAYATTAN
 *   Dolap odasına girince görevli kartınıza bakar ve sizin dolabınızı açar.
 *   "Ben 5 numarayım" demeniz gerekmez; deseniz de dikkate alınmaz.
 *
 * KODDA
 *   Bu dosyada token'dan hiç söz edilmiyor, kullanıcı Id'si de gönderilmiyor:
 *   • Token'ı her isteğe istek interceptor'u ekliyor (api/istemci.js).
 *   • Kimin notlarının isteneceğini API token'dan okuyor (NotlarController.cs).
 */

import { useState, useEffect } from "react";
import { api } from "../api/istemci.js";

function Notlar() {
    const [notlar, setNotlar] = useState([]);
    const [yeni, setYeni] = useState("");
    const [hata, setHata] = useState(null);
    const [yukleniyor, setYukleniyor] = useState(true);

    useEffect(() => {
        api.get("/notlar")
            .then((c) => setNotlar(c.data))
            .catch((err) => setHata(err.message))
            .finally(() => setYukleniyor(false));
    }, []);

    async function handleEkle(e) {
        e.preventDefault();
        setHata(null);
        try {
            const { data } = await api.post("/notlar", { metin: yeni });
            setNotlar([data, ...notlar]);
            setYeni("");
        } catch (err) {
            setHata(err.message); // Boş metinde .NET'in doğrulama mesajı: "Not metni boş olamaz."
        }
    }

    async function handleSil(id) {
        try {
            await api.delete(`/notlar/${id}`);
            setNotlar(notlar.filter((n) => n.id !== id));
        } catch (err) {
            setHata(err.message);
        }
    }

    if (yukleniyor) return <p className="yukleniyor">Yükleniyor...</p>;

    return (
        <>
            <h2>Notlarım</h2>
            <form onSubmit={handleEkle}>
                <input value={yeni} onChange={(e) => setYeni(e.target.value)} placeholder="Yeni not" />
                <button type="submit">Ekle</button>
            </form>
            {hata && <p className="hata">{hata}</p>}
            {notlar.length === 0 && <p className="soluk">Henüz notunuz yok. Diğer kullanıcıyla girip onun notlarını göremediğinizi deneyin.</p>}
            <ul>
                {notlar.map((n) => (
                    <li key={n.id}>{n.metin} <button onClick={() => handleSil(n.id)}>Sil</button></li>
                ))}
            </ul>
        </>
    );
}

export default Notlar;
