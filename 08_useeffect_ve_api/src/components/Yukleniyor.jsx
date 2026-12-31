/**
 * Yukleniyor — veri beklerken gösterilen dönen animasyon
 *
 * GERÇEK HAYATTAN
 *   "Siparişiniz hazırlanıyor" yazısı. Bunu görmeyen müşteri siparişinin unutulduğunu sanır.
 *
 * KODDA
 *   Birden fazla yerde lazım olduğu için küçük bir component yaptık: <Yukleniyor /> (Proje 2).
 *
 * RESİM KULLANMAK
 *   Resim src/assets klasöründe. import edince elimize resmin kendisi değil ADRESİ (bir metin)
 *   gelir; bu adresi <img src={...}> içine yazarız. GIF ve PNG de aynı şekilde kullanılır.
 */

import yukleniyorResmi from "../assets/yukleniyor.svg";

function Yukleniyor(){
    return(
        <div className="yukleniyor">
            <img src={yukleniyorResmi} alt="" width="32" height="32"/>
            <span>Yükleniyor...</span>
        </div>
    );
}

export default Yukleniyor;
