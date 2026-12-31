/**
 * NESNE STATE'İ — dizideki kural burada da geçerli: DEĞİŞTİRME, KOPYALA.
 *
 * GERÇEK HAYATTAN
 *   Görevlide bir oyuncunun bilgi kartı var: ad, yaş, şehir. Yaşı değişti.
 *   Eski kartı karalamak yerine yeni kart hazırlanır: bilgiler aynen geçirilir, sadece yaş farklı yazılır.
 *
 * KODDA
 *   kisi.yas = 33; setKisi(kisi);     ✗  aynı kart → React değişikliği fark etmez
 *   setKisi({ ...kisi, yas: 33 });    ✓  yeni kart → ekran güncellenir
 *              │         └─ sonra yaşın üzerine yaz
 *              └─ önce bütün bilgileri kopyala
 *
 * DİKKAT: setKisi({ yas: 33 });
 *   Yeni karta sadece yaşı yazdın; ad ve şehir KAYBOLUR. React eski kartla birleştirmez.
 */

import { useState } from "react";

function NesneState(){
    const[kisi, setKisi] = useState({ad: "Onur", yas: 32, sehir:"Sivas"});

    return(
        <div>
            <p>
                <strong>{kisi.ad}</strong>, {kisi.yas} yaşında, {kisi.sehir}
            </p>

            <button onClick={() => setKisi({...kisi, yas: kisi.yas + 1})}>Yaş + 1</button>
            <button onClick={() => setKisi({...kisi, sehir: "İstanbul"})}>İstanbul'a taşın</button>
            <button onClick={() => setKisi({ad:"Onur", yas: 32, sehir: "Sivas"})}>Başa Dön</button>
        </div>
    );
}

export default NesneState;