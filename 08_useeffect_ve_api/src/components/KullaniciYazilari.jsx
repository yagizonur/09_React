/**
 * ALIŞTIRMA ÇÖZÜMÜ: Seçilen kullanıcının yazıları
 * Görev: Bir kullanıcıya tıklanınca o kişinin yazıları gelsin.
 *
 * GERÇEK HAYATTAN
 *   Sen sadece menüden seçersin; mutfağa gidip pişirmezsin. Seçimin değişince
 *   mutfağa haber vermek garsonun işidir.
 *     Menüden seçmek      → buton: setSeciliId(1)
 *     Garsonun haberi     → useEffect, [seciliId]
 *
 * KODDA
 *   Leanne'e tıkla → setSeciliId(1) → yeniden çizim → seciliId değişti
 *   → useEffect çalışır → /users/1/posts isteği → yazılar gelir → ekranda görünür
 *
 * NEDEN İSTEĞİ BUTONDA ATMIYORUZ?
 *   İleride seçimi değiştiren başka bir yol eklersen (ör. açılır liste) istek kodunu tekrar
 *   yazman gerekirdi. Effect seçimin nasıl değiştiğine değil, değişmiş olmasına bakar.
 *
 * NOT: Konu dağılmasın diye burada hata durumu yazılmadı; gerçek projede KullaniciListesi.jsx'teki
 *   gibi try / catch / finally ekle. Hızlı tıklamalarda geç gelen eski cevap sorununu da
 *   Proje 9'daki useFetch ile çözeceğiz.
 */
import { useState, useEffect } from "react";
import Yukleniyor from "./Yukleniyor.jsx"


// Kullanıcı butonları için sabit liste(API'deki ilk 4 kullanıcı)
const kullanicilar = [
    {id: 1, ad:"Leanne"},
    {id: 2, ad:"Ervin"},
    {id: 3, ad:"Clementine"},
    {id: 4, ad:"Partricia"},
];

function KullaniciYazilari(){
    const[seciliId, setSeciliId] = useState(null); // Başta kimse seçili değil
    const[yazilar, setYazilar] = useState([]); 
    const[yukleniyor, setYukleniyor] = useState(false); // Başta bir şey yüklenmiyor

    useEffect(() => {
        // İlk çizimde seciliId null -> henüz seçim yok, bir şey yapma
        if(seciliId === null) return;
        
        async function yazilariGetir() {
            setYukleniyor(true);
            // Seçili id'yi adresin içine yerleştiriyoruz: /users/1/posts, /users/2/posts
            const cevap = await fetch(`https://jsonplaceholder.typicode.com/users/${seciliId}/posts`);
            const veri = await cevap.json();
            setYazilar(veri);
            setYukleniyor(false);
        }

        yazilariGetir();
    },[seciliId]); // seciliId her değiştiğinde yeniden çalış
    
    return(
        <div>
            {/* Butonlar sadece seçimi değiştiriyor; veri çekme işi useEffect'te */}
            {kullanicilar.map(k => (
                <button key={k.id} onClick={() => setSeciliId(k.id)} className={k.id === seciliId ? "secili" : ""}>
                    {k.ad}
                </button>
            ))}
            {/* Üç durum: henüz seçim yok / yükleniyor / yazılar geldi */}
            {seciliId === null && <p className="soluk">Bir kullanıcı seç.</p>}
            {yukleniyor && <Yukleniyor />}

            {!yukleniyor && seciliId !== null && (
                <ol>
                    {yazilar.map(y => (
                        <li key={y.id}>{y.title}</li>
                    ))}
                </ol>
            )}
        </div>
    );
}

export default KullaniciYazilari;