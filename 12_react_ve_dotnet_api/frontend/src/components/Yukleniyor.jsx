/*
 Yukleniyor - veri beklerken gösterilen dönen animasyon

 GERÇEK HAYATTAN
   Tezgâhtar depodayken "hemen geliyorum" yazısı. Müşteri unutulmadığını anlar.

 KODDA
   Proje 8'deki component'in aynısı. Birden fazla yerde lazım olduğu için ayrı bir dosyada.

 RESİM KULLANMAK
   import edince elimize resmin kendisi değil ADRESİ (bir metin) gelir;
   bu adresi <img src={...}> içine yazarız.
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