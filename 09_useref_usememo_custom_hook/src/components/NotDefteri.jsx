/**
 * NotDefteri — useLocalStorage custom hook'unun kullanımı
 *
 * Notları ekleyin, sonra sayfayı YENİLEYİN (F5). Notlar yerinde durur.
 * F12 → Application → Local Storage → localhost: "notlar" anahtarını görebilirsiniz.
 *
 * Dikkat edin: Component'in içinde hiç localStorage kodu yok. Hepsi hook'un içinde.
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
