/**
 * useFetch — Proje 8'deki "3 state + 1 useEffect" kalıbını tek satıra indirir.
 *
 * GERÇEK HAYATTAN
 *   Bürodaki hazır başvuru formu. Bir kez hazırlanır, herkes sadece kendi bilgisini doldurur.
 *   Burada doldurulan tek bilgi adrestir:
 *     const { veri, yukleniyor, hata } = useFetch("https://...");
 *
 * ESKİ İSTEĞİ İPTAL ETMEK: AbortController
 *   Büroda: Arşivden 1 numaralı dosyayı istedin, hemen ardından vazgeçip 2'yi istedin.
 *           "1'e gerek kalmadı" demezsen, 1 sonradan gelip 2'nin üstüne konabilir.
 *   Kodda:  Kullanıcı 1'e, hemen ardından 2'ye tıkladı. 1'in cevabı geç gelirse 2 seçiliyken
 *           ekranda 1'in bilgisi görünür. Bu yüzden adres değişince eski isteği iptal ederiz:
 *
 *     const iptal = new AbortController();      → vazgeçmek için bir yol hazırla
 *     fetch(adres, { signal: iptal.signal })    → isteği ona bağla
 *     iptal.abort()                             → "gerek kalmadı": bağlı istek iptal olur
 */

import { useState, useEffect } from "react";

export function useFetch(adres) {
    const [veri, setVeri] = useState(null);
    const [yukleniyor, setYukleniyor] = useState(true);
    const [hata, setHata] = useState(null);

    useEffect(() => {
        const iptal = new AbortController();

        async function getir() {
            setYukleniyor(true);
            setHata(null);
            try {
                const cevap = await fetch(adres, { signal: iptal.signal });
                if (!cevap.ok) throw new Error(`Sunucu hatası (${cevap.status})`);
                setVeri(await cevap.json());
            } catch (err) {
                // İptal edilen istek de buraya "AbortError" adıyla düşer.
                // İptali biz istedik, kullanıcıya hata olarak göstermeyiz.
                if (err.name !== "AbortError") setHata(err.message);
            } finally {
                // İptal edildiyse yeni istek hâlâ yolda demektir; "yükleniyor" yazısını kapatma.
                if (!iptal.signal.aborted) setYukleniyor(false);
            }
        }
        getir();

        // TEMİZLİK: React bu fonksiyonu adres değişince (yeni istekten hemen önce)
        // ve component ekrandan kalkınca çalıştırır.
        return () => iptal.abort();
    }, [adres]); // Adres her değiştiğinde yeni istek at

    return { veri, yukleniyor, hata };
}
