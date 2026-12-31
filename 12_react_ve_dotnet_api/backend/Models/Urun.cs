using System.ComponentModel.DataAnnotations;

namespace StokApi.Models;

// GERÇEK HAYATTAN: Her ürüne takılan bilgi kartı. Kartta hangi bilgilerin olacağı ve
// hangilerinin boş bırakılamayacağı burada yazılıdır.
//
// Bu sınıf iki iş görür:
//   1) Veritabanındaki Urunler tablosunun bir satırını temsil eder.
//   2) React'e JSON olarak gider: { id, ad, kategori, fiyat, stok }
//      DİKKAT: C#'taki "Ad", JSON'da "ad" olur (ilk harf küçülür). React'te u.ad yazılır, u.Ad değil.
//
// [Required], [Range] gibi kurallar istek gelince otomatik denetlenir (UrunlerController.cs).
public class Urun
{
    public int Id {get; set;}

    [Required(ErrorMessage = "Ürün adı zorunludur.")]
    [StringLength(100)]
    public string Ad {get; set;} = "";

    [Required(ErrorMessage = "Kategori zorunludur.")]
    [StringLength(50)]
    public string Kategori {get; set;} = "";

    [Range(0, 1_000_000, ErrorMessage = "Fiyat 0 veya daha büyük olmalıdır. Ve en fazla 1.000.000 olabilir.")]
    public decimal Fiyat { get; set;}

    [Range(0, int.MaxValue, ErrorMessage = "Stok 0 veya daha büyük olmalıdır.")]
    public int Stok {get; set;}
}