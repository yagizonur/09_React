import { useState } from "react";
import { api } from "../api/istemci.js";
import { useAuth } from "../context/AuthContext.jsx";

/**
 * API'nin üç farklı korumadaki adresini buradan deneyip durum kodlarını görebilirsiniz.
 *   200 OK · 401 Unauthorized (kimsin?) · 403 Forbidden (yetkin yok)
 */
function Anasayfa() {
    const { kullanici } = useAuth();
    const [sonuclar, setSonuclar] = useState([]);

    async function dene(adres) {
        try {
            const { status } = await api.get(adres);
            setSonuclar((s) => [{ adres, durum: status, mesaj: "Başarılı" }, ...s]);
        } catch (err) {
            setSonuclar((s) => [{ adres, durum: err.durum ?? "—", mesaj: err.message }, ...s]);
        }
    }

    return (
        <>
            <h2>Anasayfa</h2>
            <p>
                Test kullanıcıları: <code>admin / Admin123.</code> ve <code>ayse / Ayse123.</code>
                <br />Şu an: {kullanici ? <strong>{kullanici.kullaniciAdi}</strong> : <em>misafir</em>}
            </p>

            <button onClick={() => dene("/auth/ben")}>GET /api/auth/ben</button>
            <button onClick={() => dene("/notlar")}>GET /api/notlar</button>
            <button onClick={() => dene("/admin/rapor")}>GET /api/admin/rapor</button>

            {sonuclar.length > 0 && (
                <table style={{ marginTop: 12 }}>
                    <thead><tr><th>Adres</th><th>Durum</th><th>Mesaj</th></tr></thead>
                    <tbody>
                        {sonuclar.map((s, i) => (
                            <tr key={i}>
                                <td><code>{s.adres}</code></td>
                                <td><span className={`rozet ${s.durum === 200 ? "yesil" : "kirmizi"}`}>{s.durum}</span></td>
                                <td>{s.mesaj}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </>
    );
}

export default Anasayfa;
