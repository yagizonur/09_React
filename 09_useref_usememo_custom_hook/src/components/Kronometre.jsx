/**
 * Kronometre — useRef ile "ekranda görünmeyen" bir değeri saklamak
 *
 * GERÇEK HAYATTAN
 *   Büroda bir sayaç çalıştırıp fişini aldın. Fişteki numara olmadan sayacı durduramazsın.
 *     Geçen süre     → duvardaki panoda, herkes görür   → state
 *     Fiş numarası   → cebinde, sadece sana lazım       → ref
 *
 * KODDA
 *   setInterval(fonksiyon, 1000) fonksiyonu her saniye çalıştırır ve bir NUMARA verir.
 *   Durdurmak için: clearInterval(numara). Numarayı nerede tutalım?
 *     let       ✗ her çizimde sıfırlanır, fiş kaybolur
 *     useState  ✗ çalışır ama ekranda görünmeyen bir şey için boşuna çizim yapar
 *     useRef    ✓ çizimler arasında kalır, çizim yaptırmaz
 *
 * KURAL: Ekranda görünüyorsa state, sadece hatırlanacaksa ref.
 */

import { useState, useRef, useEffect } from "react";

function Kronometre() {
    const [saniye, setSaniye] = useState(0);
    const [calisiyor, setCalisiyor] = useState(false);
    const zamanlayiciRef = useRef(null);

    function handleBaslat() {
        if (calisiyor) return;
        setCalisiyor(true);
        // Fonksiyonlu güncelleme (Proje 4): her seferinde en güncel değerin üzerine ekler.
        zamanlayiciRef.current = setInterval(() => setSaniye((s) => s + 1), 1000);
    }

    function handleDurdur() {
        clearInterval(zamanlayiciRef.current);
        setCalisiyor(false);
    }

    function handleSifirla() {
        handleDurdur();
        setSaniye(0);
    }

    // TEMİZLİK: useEffect'in içinden döndürülen fonksiyonu React, component ekrandan kalkarken çalıştırır.
    // Bunu yazmazsak kronometre ekranda olmasa bile zamanlayıcı arka planda saymaya devam eder.
    useEffect(() => {
        return () => clearInterval(zamanlayiciRef.current);
    }, []);

    // 75 saniye → dk = "01", sn = "15".  padStart(2, "0"): tek haneliyse başına 0 koyar.
    const dk = String(Math.floor(saniye / 60)).padStart(2, "0");
    const sn = String(saniye % 60).padStart(2, "0");

    return (
        <div>
            <p style={{ fontSize: 36, fontFamily: "var(--kod)", margin: "0 0 8px" }}>{dk}:{sn}</p>
            <button onClick={handleBaslat} disabled={calisiyor}>Başlat</button>
            <button onClick={handleDurdur} disabled={!calisiyor}>Durdur</button>
            <button onClick={handleSifirla}>Sıfırla</button>
        </div>
    );
}

export default Kronometre;
