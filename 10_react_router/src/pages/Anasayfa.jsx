import KonuAnlatimi from "../ders/KonuAnlatimi.jsx";

// Sayfalar da normal component'tir; React için bir farkları yok.
// Rotalarda kullanılanları pages/ klasörüne koymak sadece düzen içindir.
// Bu sayfa dersin anlatımını gösterir (ders/ klasörü sadece görünüm içindir).
function Anasayfa() {
    return <KonuAnlatimi />;
}

export default Anasayfa;
