function Panel({ kullanici }) {
    return (
        <>
            <h2>Panel</h2>
            <p>Hoş geldin <strong>{kullanici}</strong>! Bu sayfayı sadece giriş yapanlar görebilir.</p>
            <p className="soluk">Şimdi sayfayı yenileyin (F5): state sıfırlanır ve tekrar girişe yönlendirilirsiniz.
                Bunu Proje 11'de localStorage ile, Proje 13'te JWT token ile çözeceğiz.</p>
        </>
    );
}

export default Panel;
