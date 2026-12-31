/**
 * OdakKutusu — useRef ile sayfadaki bir elemana ulaşmak
 *
 * GERÇEK HAYATTAN
 *   Muhasebeci cebindeki kâğıda bir müşterinin dahili numarasını yazar. Bir şey gerekince
 *   bütün binayı aramaz, doğrudan onu arar: "Kapıyı aç."
 *     Not kâğıdı     → kutuRef
 *     Kâğıttaki kişi → kutuRef.current (gerçek input elemanı)
 *     Arayıp istemek → kutuRef.current.focus()
 *
 * KODDA
 *   1) const kutuRef = useRef(null);   → boş bir not kâğıdı
 *   2) <input ref={kutuRef} />         → React, input sayfaya gelince onu kâğıda yazar
 *   3) kutuRef.current.focus();        → "imleci içine al"
 *
 * NE ZAMAN KULLANILIR?
 *   Normalde elemanlara dokunmayız, state'i değiştiririz. Ref; odaklanmak, kaydırmak, video
 *   oynatmak gibi sadece elemanın kendisine söylenebilen işler içindir.
 */

import { useRef } from "react";

function OdakKutusu() {
    const kutuRef = useRef(null);

    function handleOdaklan() {
        kutuRef.current.focus();
    }

    function handleTemizle() {
        kutuRef.current.value = "";
        kutuRef.current.focus();
    }

    return (
        <div>
            <input ref={kutuRef} placeholder="Buraya yazılacak..." />
            <button onClick={handleOdaklan}>Kutuya odaklan</button>
            <button onClick={handleTemizle}>Temizle ve odaklan</button>
            <p className="soluk">
                Not: Burada input'un değerini state'te tutmadık (kontrolsüz input). Basit işlerde yeterli;
                formlarda yine Proje 7'deki gibi state kullanın.
            </p>
        </div>
    );
}

export default OdakKutusu;
