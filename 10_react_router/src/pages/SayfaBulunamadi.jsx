import { Link, useLocation } from "react-router";

function SayfaBulunamadi() {
    const { pathname } = useLocation();
    return (
        <>
            <h2>404 — Sayfa bulunamadı</h2>
            <p><code>{pathname}</code> adresinde bir sayfa yok.</p>
            <Link to="/">Anasayfaya dön</Link>
        </>
    );
}

export default SayfaBulunamadi;
