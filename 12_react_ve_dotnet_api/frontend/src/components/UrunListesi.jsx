/*
 UrunListesi - ürünleri tablo olarak gösterir.

 GERÇEK HAYATTAN
   Mağazadaki ürün kataloğu. Ürünleri gösterir ama kendisi ürün silemez;
   istediğini işaretlersin, işlemi görevli yapar.

 KODDA
   Kendi state'i yok; ihtiyacı olan her şey App'ten props ile gelir:
     urunler    -> gösterilecek ürünler (arama App'te uygulanmış olarak gelir)
     onDuzenle  -> "Düzenle"ye basılınca çağrılacak fonksiyon
     onSil      -> "Sil"e basılınca çağrılacak fonksiyon   (Proje 5'teki SilButonu gibi)
*/

function UrunListesi({urunler, onDuzenle, onSil}){
    if(urunler.length === 0) return <p className="soluk">Ürün bulunamadı.</p>

    return(
        <table>
            <thead>
                <tr>
                    <th>Ürün</th>
                    <th>Kategori</th>
                    <th>Fiyat</th>
                    <th>Stok</th>
                    <th>İşlemler</th>
                </tr>
            </thead>
            <tbody>
                {urunler.map((u) => (
                <tr key={u.id}>
                    <td>{u.ad}</td>
                    <td><span className="rozet">{u.kategori}</span></td>
                    <td>{u.fiyat.toLocaleString("tr-TR")} ₺</td>
                    <td>
                        {/* İç içe ternary, soldan sağa okunur:
                            stok 0 mı? → kırmızı.  Değilse 5 veya az mı? → normal renk.  O da değilse → yeşil. */}
                        <span className={u.stok === 0 ? "rozet kirmizi" : u.stok <= 5 ? "rozet" : "rozet yesil"}>
                            {u.stok === 0 ? "Tükendi" : `${u.stok} adet`}
                        </span>
                    </td>
                    <td>
                        <button onClick={() => onDuzenle(u)}>Düzenle</button>
                        <button onClick={() => onSil(u)}>Sil</button>
                    </td>
                </tr>
                ))}
            </tbody>
        </table>
    );
}
export default UrunListesi;