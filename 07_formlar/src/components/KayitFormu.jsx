/**
 * KayitFormu — form gönderme + gönderilen kayıtları listede göstermek
 *
 * GERÇEK HAYATTAN
 *   Garsonun defterinde iki bölüm var: şu an yazılan sipariş ve mutfağa verilmiş siparişler.
 *   Sipariş tamamlanınca alttaki listeye geçer, üstteki sayfa yeni müşteri için boşalır.
 *     Yazılan sipariş       → ad, email
 *     Verilmiş siparişler   → kayitlar
 *     Boş sipariş verilmez  → gecerli değilse buton tıklanamaz
 *
 * KODDA (handleSubmit)
 *   1) e.preventDefault()              → sayfa yenilenmesin
 *   2) [...kayitlar, yeniKayit]        → listeyi KOPYALA, yeni kaydı ekle (Proje 4)
 *   3) setAd(""), setEmail("")         → alanları boşalt
 *
 *   "gecerli" state değildir, her çizimde ad'dan HESAPLANIR.
 *
 * Date.now(): o anı milisaniye olarak verir (ör. 1767168000000). Sipariş numarası gibi,
 * her kayda farklı bir id vermek için kullanıyoruz (key için lazım, Proje 6).
 */

import { useState } from "react";

function KayitFormu(){
    // Her form alanı için ayrı state
    const[ad, setAd] = useState("");
    const[email, setEmail] = useState("");
    // Gönderilen kayıtların listesi(başta boş liste)
    const[kayitlar, setKayitlar] = useState([]);

    function handleSubmit(e) {
        e.preventDefault(); // Sayfanın yenilenmesini engelle! (unutulursa tüm state kaybolur)

        // Kısa yazım: alan adı ile değişken adı aynıysa bir kez yazmak yeter.
        // {id: ..., ad, email}  =  {id: ..., ad: ad, email: email}
        setKayitlar([...kayitlar, {id: Date.now(), ad, email}]);

        // Formu temizle: state boşalınca input'lar da boşalır(value={ad} sayesinde)
        setAd("");
        setEmail("");
    }

    // Hesaplanan değer: ad boş değilse form geçerli
    // trim(): baştaki/sondaki boşlukları siler; sadece boşluk yazılmışsa da geçersiz sayılır.
    const gecerli = ad.trim() !== "";

    return(
        <div>
            <form onSubmit={handleSubmit}>
                <input value={ad} onChange={e => setAd(e.target.value)} placeholder="Adınız..." />
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="E-Posta" type="email" />
                {/* type="submit": tıklanınca veya bir input'ta Enter'a basılınca formun onSubmit'i çalışır */}
                <button type="submit" disabled={!gecerli}>Kaydet</button>
            </form>

            <h3 style={{marginBottom: 4}}>Kayıtlar ({kayitlar.length})</h3>

            {kayitlar.length === 0 ? (
                <p className="soluk">Henüz kayıt yok.</p>
            ): (
                <ul>
                    {kayitlar.map(k => (
                        // E-posta girildiyse adın yanında parantez içinde göster, girilmediyse gösterme.
                        <li key={k.id}>{k.ad} {k.email && `(${k.email})`}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default KayitFormu;