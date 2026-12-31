/**
 * NotDefteri — useLocalStorage custom hook'unun kullanımı
 *
 * GERÇEK HAYATTAN
 *   Panodaki yazılar akşam silinir (state, sayfa yenilenince gider).
 *   Çekmecedeki dosya ertesi gün de yerindedir (localStorage).
 *
 * DENEYİN
 *   Not ekleyip sayfayı YENİLEYİN (F5): notlar yerinde durur.
 *   F12 → Application → Local Storage → localhost: "notlar" kaydını görebilirsiniz.
 *
 * KODDA
 *   Bu dosyada hiç localStorage kodu yok, hepsi hook'un içinde. useState yerine
 *   useLocalStorage yazmak, notların kalıcı olması için yeterli.
 */

import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

function NotDefteri() {
    const [notlar, setNotlar] = useLocalStorage("notlar", []);
    const [yeni, setYeni] = useState("");

    function handleEkle(e) {
        e.preventDefault();
        if (!yeni.trim()) return;
        setNotlar([...notlar, { id: Date.now(), metin: yeni.trim() }]);
        setYeni("");
    }

    return (
        <div>
            <form onSubmit={handleEkle}>
                <input value={yeni} onChange={(e) => setYeni(e.target.value)} placeholder="Yeni not" />
                <button type="submit">Ekle</button>
            </form>
            {notlar.length === 0 && <p className="soluk">Henüz not yok.</p>}
            <ul>
                {notlar.map((n) => (
                    <li key={n.id}>
                        {n.metin}
                        <button onClick={() => setNotlar(notlar.filter((x) => x.id !== n.id))}>Sil</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default NotDefteri;
