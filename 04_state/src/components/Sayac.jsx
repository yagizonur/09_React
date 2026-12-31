/**
 * DOĞRU ÖRNEK: useState ile sayaç
 *
 * TABELADA                                      KODDA
 *   1) Maç başlar. Görevli defterine 0 yazar,     İlk çizim: useState(0) → sayi = 0
 *      tabelada 0 görünür.
 *   2) Gol olur, görevliye haber verilir.         Butona basılır: setSayi(1)
 *   3) Görevli defterine 1 yazar.                 React yeni değeri saklar
 *   4) Tabela yenilenir.                          Sayac fonksiyonu BAŞTAN çalışır, sayi = 1
 *
 * "FONKSİYON BAŞTAN ÇALIŞIYORSA NEDEN YİNE 0 OLMUYOR?"
 *   useState(0) satırı tekrar çalışır ama React bu kez 0'a bakmaz; defterinde 1 yazıyordur, onu verir.
 *   Başlangıç değeri SADECE ilk çizimde kullanılır.
 *
 * C# İLE DÜŞÜN
 *   let sayi = 0   → metodun içindeki yerel değişken: her çağrıda sıfırlanır
 *   useState(0)    → sınıfın alanı (field): metot bitse de değeri durur
 */
 
import { useState } from "react"; // "use" ile başlayan hazır React fonksiyonlarına hook denir

function Sayac() {
    const[sayi, setSayi] = useState(0);
//        ⬆️     ⬆️               ⬆️  
//       mevcut  değiştirme       başlangıç değeri
//       değer   fonksiyonu       (sadece ilk çizimde kullanılır)

// useState iki elemanlı bir dizi döndürür: [değer, değiştirici].
// Dizi destructuring ile bunlara istediğimiz ismi veriyoruz.
// Gelenek: [x, setX] - örn: [isim, setIsim], [acik, setAcik]

// Bu satır her çizimde çalışır. Butona bas ve F12 → Console'da fonksiyonun yeniden çalıştığını gör.
// (Geliştirme sırasında StrictMode yüzünden mesaj ikişer kez çıkabilir; bu normaldir.)
console.log("Sayaç render edildi. sayi=",sayi);

return(
    <div>
        <p style={{fontSize: 28, fontWeight: 700, margin: "0 0 8px"}}>{sayi}</p>

        <button onClick={() => setSayi(sayi + 1)}>Artır</button>
        <button onClick={() => setSayi(sayi - 1)}>Azalt</button>
        <button onClick={() => setSayi(0)}>Sıfırla</button>
    </div>
);
}

export default Sayac;
