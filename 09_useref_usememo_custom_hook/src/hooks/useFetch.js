/**
 * useFetch — Proje 8'deki "3 state + 1 useEffect" kalıbını tek satıra indirir.
 *
 * ÖNCE (her component'te tekrar):
 *   const [veri, setVeri] = useState(null);
 *   const [yukleniyor, setYukleniyor] = useState(true);
 *   const [hata, setHata] = useState(null);
 *   useEffect(() => { ...fetch...try/catch/finally... }, [adres]);
 *
 * SONRA:
 *   const { veri, yukleniyor, hata } = useFetch("https://...");
 *
 * EK: AbortController
 *   Adres hızlıca değişirse (kullanıcı art arda tıklarsa) eski istek iptal edilir.
 *   Böylece geç gelen ESKİ cevap, yeni cevabın üzerine yazılmaz.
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
                if (err.name !== "AbortError") setHata(err.message); // İptal bir hata değildir
            } finally {
                if (!iptal.signal.aborted) setYukleniyor(false);
            }
        }
        getir();

        // Temizlik: adres değişirse veya component kalkarsa istek iptal edilir.
        return () => iptal.abort();
    }, [adres]);

    return { veri, yukleniyor, hata };
}
