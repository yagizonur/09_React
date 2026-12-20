/**
 * Kronometre — useRef ile "ekranda görünmeyen" bir değeri saklamak
 *
 * setInterval bir numara döndürür. Durdurmak için clearInterval(numara) gerekir.
 * Bu numarayı nerede tutalım?
 *
 *   let id = setInterval(...)     ✗ Her çizimde "let id" baştan oluşur, numara kaybolur.
 *   useState ile                  ✗ Çalışır ama numara ekranda gösterilmiyor; boşuna yeniden çizim.
 *   useRef ile                    ✓ Çizimler arasında kalır, değişince yeniden çizim olmaz.
 *
 * Geçen süre ise EKRANDA görünüyor → o yüzden state.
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

    // Component ekrandan kalkarsa zamanlayıcı arka planda çalışmaya devam etmesin (temizlik).
    useEffect(() => {
        return () => clearInterval(zamanlayiciRef.current);
    }, []);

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
