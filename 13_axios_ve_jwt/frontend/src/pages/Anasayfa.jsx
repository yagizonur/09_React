import { useState } from "react";
import { api } from "../api/istemci.js";
import { useAuth } from "../context/AuthContext.jsx";
import KonuAnlatimi from "../ders/KonuAnlatimi.jsx";

/**
 * Deneme sayfası: üç kapıyı deneyip hangisinin açıldığını görün.
 * Önce misafirken, sonra "ayse" ile, en son "admin" ile deneyip sonuçları karşılaştırın.
 *   200 OK           → kapı açıldı
 *   401 Unauthorized → "kartınız yok veya geçersiz"
 *   403 Forbidden    → "kartınız geçerli ama buraya yetkiniz yok"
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
        // KonuAnlatimi dersin yazılarını gösterir, aşağıdaki denemeyi de 1. örneğin içine koyar (children, Proje 3).
        <KonuAnlatimi>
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
        </KonuAnlatimi>
    );
}

export default Anasayfa;
