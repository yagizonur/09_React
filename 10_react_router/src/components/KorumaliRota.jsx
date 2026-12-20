/**
 * KorumaliRota — giriş yapmamış kullanıcıyı içeri almayan "kapı" (MVC'deki [Authorize])
 *
 * App.jsx'te korunacak rotalar bunun İÇİNE yazılır:
 *   <Route element={<KorumaliRota kullanici={kullanici} />}>
 *     <Route path="panel" element={<Panel />} />
 *   </Route>
 *
 * Giriş yapılmışsa → <Outlet /> çizilir, yani içindeki sayfa (Panel) görünür.
 * Yapılmamışsa     → <Navigate> ile /giris'e yönlendirilir.
 *
 * state={{ geldigiYer: konum.pathname }}
 *   Kullanıcının nereye gitmek istediğini giriş sayfasına not olarak iletiriz.
 *   Giriş başarılı olunca onu oraya geri göndeririz (MVC'deki ReturnUrl).
 *
 * replace: Geçmişe yeni kayıt eklemez. Böylece "Geri" butonu kullanıcıyı tekrar
 *          korumalı sayfaya → tekrar girişe → ... döngüsüne sokmaz.
 *
 * GÜVENLİK UYARISI: Bu sadece ARAYÜZDE gizlemedir. Gerçek koruma sunucuda yapılır
 * (Proje 13'te .NET tarafında [Authorize] ile göreceğiz). Tarayıcıdaki kod her zaman değiştirilebilir.
 */

import { Navigate, Outlet, useLocation } from "react-router";

function KorumaliRota({ kullanici }) {
    const konum = useLocation();

    if (!kullanici) {
        return <Navigate to="/giris" replace state={{ geldigiYer: konum.pathname }} />;
    }
    return <Outlet />;
}

export default KorumaliRota;
