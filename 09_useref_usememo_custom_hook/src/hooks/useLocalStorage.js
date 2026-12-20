/**
 * useLocalStorage — useState gibi çalışır ama değeri tarayıcıya kaydeder.
 * Sayfa yenilense bile değer kaybolmaz.
 *
 * KULLANIMI (useState ile birebir aynı):
 *   const [notlar, setNotlar] = useLocalStorage("notlar", []);
 *
 * localStorage sadece METİN saklar. Bu yüzden:
 *   kaydederken → JSON.stringify(deger)   (nesne → metin)
 *   okurken     → JSON.parse(metin)        (metin → nesne)
 */

import { useState, useEffect } from "react";

export function useLocalStorage(anahtar, baslangicDegeri) {
    // useState'e fonksiyon verirsek sadece İLK çizimde çalışır (her çizimde localStorage okunmaz).
    const [deger, setDeger] = useState(() => {
        try {
            const kayitli = localStorage.getItem(anahtar);
            return kayitli !== null ? JSON.parse(kayitli) : baslangicDegeri;
        } catch {
            return baslangicDegeri; // Bozuk veri veya gizli sekme: başlangıç değerini kullan
        }
    });

    // Değer her değiştiğinde tarayıcıya yaz.
    useEffect(() => {
        try {
            localStorage.setItem(anahtar, JSON.stringify(deger));
        } catch {
            // Tarayıcı izin vermiyorsa sessizce geç; uygulama yine çalışsın.
        }
    }, [anahtar, deger]);

    // useState ile aynı şekli döndürüyoruz: [değer, değiştirici]
    return [deger, setDeger];
}
