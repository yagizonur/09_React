/**
 * OdakKutusu — useRef ile bir DOM elemanına ulaşmak
 *
 * React'te normalde document.getElementById kullanmayız; ekranı React çizer.
 * Ama bazı işler sadece DOM elemanının kendisiyle yapılabilir:
 *   odaklanmak (focus), içeriği seçmek (select), kaydırmak (scrollIntoView), video oynatmak...
 *
 * ADIMLAR
 *   1) const kutuRef = useRef(null);        → boş bir "kutu" oluştur
 *   2) <input ref={kutuRef} />              → React, input çizilince onu kutuRef.current'a koyar
 *   3) kutuRef.current.focus();             → artık gerçek input elemanı elimizde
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
