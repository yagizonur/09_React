import { Link } from "react-router";

function Yetkisiz() {
    return (
        <>
            <h2>403 — Yetkiniz yok</h2>
            <p>Bu sayfayı görmek için gerekli role sahip değilsiniz.</p>
            <Link to="/">Anasayfaya dön</Link>
        </>
    );
}

export default Yetkisiz;
