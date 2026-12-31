export const URUNLER = [
    { id: 1, ad: "Kablosuz Kulaklık", fiyat: 1299, emoji: "🎧" },
    { id: 2, ad: "Akıllı Saat", fiyat: 3499, emoji: "⌚" },
    { id: 3, ad: "Mekanik Klavye", fiyat: 1850, emoji: "⌨️" },
    { id: 4, ad: "Oyuncu Mouse", fiyat: 749, emoji: "🖱️" },
    { id: 5, ad: "Powerbank", fiyat: 599, emoji: "🔋" },
    { id: 6, ad: "Bluetooth Hoparlör", fiyat: 999, emoji: "🔊" },
];

// Sayıyı Türk lirası biçiminde yazar: 1299 → "₺1.299,00"
export const tl = (sayi) => sayi.toLocaleString("tr-TR", { style: "currency", currency: "TRY" });
