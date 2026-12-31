/**
 * useLocalStorage — useState gibi çalışır ama değeri tarayıcıya kaydeder.
 *
 * GERÇEK HAYATTAN
 *   Panoya yazdığın her şeyi aynı anda çekmecedeki dosyaya da yazmak. Büro kapanıp açılınca
 *   (sayfa yenilenince) pano boştur ama dosyaya bakıp yeniden doldurursun.
 *     Pano → state     Çekmece → localStorage     Dosyanın etiketi → anahtar ("notlar")
 *
 * KULLANIMI (useState ile aynı, sadece başına etiket eklenir):
 *   const [notlar, setNotlar] = useLocalStorage("notlar", []);
 *
 * localStorage sadece METİN saklar. Dizi ve nesneleri metne çevirip geri çeviririz:
 *   kaydederken → JSON.stringify(deger)   (nesne → metin)
 *   okurken     → JSON.parse(metin)       (metin → nesne)
 */

import { useState, useEffect } from "react";

export function useLocalStorage(anahtar, baslangicDegeri) {
    // useState'e değer yerine FONKSİYON verdik. React onu sadece İLK çizimde çalıştırır ve dönen
    // değeri başlangıç değeri yapar. Böylece localStorage her çizimde boşuna okunmaz.
    const [deger, setDeger] = useState(() => {
        try {
            const kayitli = localStorage.getItem(anahtar);
            // null → bu anahtarla daha önce hiç kayıt yapılmamış
            return kayitli !== null ? JSON.parse(kayitli) : baslangicDegeri;
        } catch {
            return baslangicDegeri; // Kayıt bozuksa veya tarayıcı okumaya izin vermiyorsa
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
