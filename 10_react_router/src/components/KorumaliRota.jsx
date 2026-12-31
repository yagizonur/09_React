/**
 * KorumaliRota — giriş yapmamış kullanıcıyı içeri almayan kapı (MVC'deki [Authorize])
 *
 * GERÇEK HAYATTAN
 *   Bazı odaların kapısında görevli durur. Kaydın varsa geçersin; yoksa danışmaya yollar ve
 *   eline "bu kişi Panel odasına gidecekti" yazan bir not verir. Kayıt olunca doğrudan oraya gidersin.
 *
 * KODDA
 *   Giriş yapılmışsa → <Outlet />: içindeki sayfa (Panel) görünür
 *   Yapılmamışsa     → <Navigate>: kullanıcı /giris'e gider
 *
 *   state={{ geldigiYer: konum.pathname }}
 *     Eline verilen nottur. Giris.jsx bunu okuyup kullanıcıyı geri gönderir (MVC'deki ReturnUrl).
 *     DİKKAT: Buradaki "state", useState ile ilgili değildir; sadece adı aynıdır.
 *
 *   replace
 *     Tarayıcı geçmişinde /panel'in YERİNE /giris yazılır. Yazılmasaydı "Geri" butonu kullanıcıyı
 *     yine bu kapıya getirir, kapı da onu yine danışmaya yollardı.
 *
 * GÜVENLİK UYARISI: Bu sadece EKRANDA gizlemedir. Tarayıcıdaki kodu herkes değiştirebilir.
 * Gerçek koruma sunucuda yapılır (Proje 13'te .NET tarafındaki [Authorize]).
 */

import { Navigate, Outlet, useLocation } from "react-router";

function KorumaliRota({ kullanici }) {
    const konum = useLocation(); // Şu anki adres bilgisi. konum.pathname → "/panel"

    if (!kullanici) {
        return <Navigate to="/giris" replace state={{ geldigiYer: konum.pathname }} />;
    }
    return <Outlet />;
}

export default KorumaliRota;
