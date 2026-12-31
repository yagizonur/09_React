// Örnek veri. Gerçek projede bu liste API'den gelir (Proje 12 ve E-Ticaret projesi).
export const URUNLER = [
    { id: 1, ad: "iPhone 15", kategori: "telefon", fiyat: 54999, aciklama: "6.1 inç ekran, 128 GB." },
    { id: 2, ad: "Samsung S25", kategori: "telefon", fiyat: 49999, aciklama: "Yapay zeka destekli kamera." },
    { id: 3, ad: "MacBook Air", kategori: "bilgisayar", fiyat: 42999, aciklama: "M3 işlemci, 16 GB RAM." },
    { id: 4, ad: "Asus Zenbook", kategori: "bilgisayar", fiyat: 35999, aciklama: "OLED ekran, 1 TB SSD." },
    { id: 5, ad: "Dyson Süpürge", kategori: "ev", fiyat: 18999, aciklama: "Kablosuz dikey süpürge." },
    { id: 6, ad: "Airfryer", kategori: "ev", fiyat: 3999, aciklama: "Yağsız fritöz, 5.5 litre." },
];

export const KATEGORILER = ["telefon", "bilgisayar", "ev"];

// Sayıyı Türk lirası biçiminde yazar: 54999 → "₺54.999,00"
export const tl = (sayi) => sayi.toLocaleString("tr-TR", { style: "currency", currency: "TRY" });
