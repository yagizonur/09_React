/**
 * Kutu — "children" prop'u
 *
 * GERÇEK HAYATTAN
 *   isim ve boy bardağın ÜZERİNE yazılır; kahve ise bardağın İÇİNE konur.
 *   Bardak içinde çay mı kahve mi olduğunu bilmez, ne konursa onu taşır.
 *
 * KODDA
 *   <Kutu baslik="Duyuru">          ← baslik: üzerine yazılan (normal prop)
 *     <p>Yarın ders yok.</p>        ← children: içine konan
 *   </Kutu>
 *
 *   Açılış ve kapanış etiketinin arasına yazılanlar, React tarafından "children" adıyla
 *   kendiliğinden gönderilir. Kutu çerçeveyi çizer, children'ı içine yerleştirir.
 *
 * NEREDE İŞE YARAR?
 *   Başka içerikleri saran her yerde: kart, açılır pencere (modal), panel, sayfa düzeni.
 *   C#'taki karşılığı: _Layout.cshtml'deki @RenderBody()
 */
function Kutu({baslik, children}){
    return(
        <div className="kart" style={{marginBottom: 10}}>
            <h3>{baslik}</h3>
            {/* <Kutu> ile </Kutu> arasına yazılanlar tam buraya yerleşir */}
            {children}
        </div>
    );
}

export default Kutu;