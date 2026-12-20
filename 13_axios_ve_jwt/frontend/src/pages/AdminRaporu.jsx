import { useState, useEffect } from "react";
import { api } from "../api/istemci.js";

function AdminRaporu() {
    const [rapor, setRapor] = useState(null);
    const [hata, setHata] = useState(null);

    useEffect(() => {
        api.get("/admin/rapor")
            .then((c) => setRapor(c.data))
            .catch((err) => setHata(err.message));
    }, []);

    return (
        <>
            <h2>Admin raporu</h2>
            {hata && <p className="hata">{hata}</p>}
            {rapor && (
                <div className="kart">
                    <p>{rapor.mesaj}</p>
                    <p className="soluk">Kullanıcı: {rapor.aktifKullanici} · Sunucu saati: {new Date(rapor.sunucuZamani).toLocaleString("tr-TR")}</p>
                </div>
            )}
        </>
    );
}

export default AdminRaporu;
