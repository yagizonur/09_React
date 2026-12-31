// KARŞILAŞTIRMA DOSYASI: api.js'in axios yerine fetch ile yazılmış hali.
// Proje bunu KULLANMAZ, hiçbir yerden import edilmez. İki dosyayı yan yana açıp
// axios'un bizim yerimize neler yaptığını görmek için duruyor.
// Denemek istersen içeriğini api.js'e kopyalaman yeterli.
//
// "/api/..." istekleri vite.config.js'teki proxy ile http://localhost:5000'e gider.
//
// Proje 8'de fetch ile sadece veri OKUMUŞTUK. Veri GÖNDERMEK için üç ayar daha gerekir:
//   method  → "POST", "PUT", "DELETE" (yazılmazsa GET)
//   headers → sunucuya "gövdede JSON var" deriz
//   body    → JSON.stringify(nesne): nesne metne çevrilerek gönderilir

const ADRES = "/api/urunler";

// Dört işlemin ortak kısmı: isteği at, hatayı kontrol et, cevabı JSON'dan çevir.
async function istek(adres, method = "GET", veri) {
  const cevap = await fetch(adres, {
    method,
    headers: { "Content-Type": "application/json" },
    body: veri ? JSON.stringify(veri) : undefined,
  });

  if (!cevap.ok) {
    // Doğrulama hatasında .NET şöyle cevap verir: { errors: { Ad: ["Ürün adı zorunludur."] } }
    //   .catch(() => null)     → cevap JSON değilse hata verme, null say
    //   Object.values(errors)  → sadece mesaj listelerini al: [["Ürün adı zorunludur."]]
    //   .flat()                → iç içe dizileri tek diziye indir: ["Ürün adı zorunludur."]
    //   .join(" ")             → mesajları aralarına boşluk koyup tek metin yap
    const hata = await cevap.json().catch(() => null);
    const mesajlar = hata?.errors ? Object.values(hata.errors).flat().join(" ") : null;
    throw new Error(mesajlar ?? `Sunucu hatası (${cevap.status})`);
  }

  // Silmede sunucu 204 döner ve gövde boştur; boş gövdede cevap.json() hata verirdi.
  return cevap.status === 204 ? null : cevap.json();
}

export const urunleriGetir = () => istek(ADRES);
export const urunEkle = (urun) => istek(ADRES, "POST", urun);
export const urunGuncelle = (id, urun) => istek(`${ADRES}/${id}`, "PUT", urun);
export const urunSil = (id) => istek(`${ADRES}/${id}`, "DELETE");
