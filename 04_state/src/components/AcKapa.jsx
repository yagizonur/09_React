/**
 * true / false STATE: göster ve gizle
 *
 * GERÇEK HAYATTAN
 *   Tabelanın ışık düğmesi: iki durumu var, açık veya kapalı.
 *   Her basışta tersine döner: kapalıysa açılır, açıksa kapanır.
 *
 * KODDA
 *   1) Başta acik = false → paragraf yok, butonda "Göster" yazar.
 *   2) Butona basılınca setAcik(!acik). "!" değeri tersine çevirir: !false → true
 *   3) Yeniden çizilir, acik = true → paragraf görünür, butonda "Gizle" yazar.
 *
 *   Paragrafı biz gizleyip açmıyoruz; sadece "açık mı?" bilgisini değiştiriyoruz.
 *   Menü, açılır pencere, şifreyi göster düğmesi ve karanlık mod da aynı şekilde yapılır.
 *
 * STATE BAŞKA NELER TUTABİLİR?
 *   useState(0) sayı · useState("") metin · useState([]) dizi · useState({ ... }) nesne
 */
import { useState } from "react";

function AcKapa(){
    const[acik, setAcik] = useState(false); // Başlangıçta kapalı 

    return(
        <div>
            {/* Buton yazısı da state'e göre değişiyor(ternary: koşul ? doğruysa : yanlışsa) */}
            <button onClick={() => setAcik(!acik)}>{acik ? "Gizle" : "Göster"}</button>
            {/* && : soldaki (acik) true ise sağdaki paragraf gösterilir, false ise hiçbir şey gösterilmez.
            Bu yazımı Proje 6'da ayrıntılı göreceğiz.
            */}
            {acik && <p>Merhaba! Bu paragraf state ile gösteriliyor.</p>}
        </div>
    );
}

export default AcKapa;