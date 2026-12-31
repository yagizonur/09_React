using System.ComponentModel.DataAnnotations;

namespace AuthApi.Models;

public class Kullanici
{
    public int Id { get; set; }
    public string KullaniciAdi { get; set; } = "";
    public string AdSoyad { get; set; } = "";
    public string Sifre { get; set; } = ""; // Ders için düz metin. Gerçek projede şifre ASLA böyle saklanmaz, hash'lenir (geri çevrilemez hale getirilir); E-Ticaret projesinde Identity ile.
    public string Rol { get; set; } = "uye";
}

// React'ten gelen giriş isteği
public class GirisModel
{
    [Required(ErrorMessage = "Kullanıcı adı zorunludur.")]
    public string KullaniciAdi { get; set; } = "";

    [Required(ErrorMessage = "Şifre zorunludur.")]
    public string Sifre { get; set; } = "";
}

// React'e dönen cevaplar. DTO = "taşıma nesnesi": sadece dışarı çıkmasında sakınca olmayan alanlar.
// Kullanici sınıfını doğrudan döndürseydik Sifre alanı da React'e giderdi.
public record KullaniciDto(int Id, string KullaniciAdi, string AdSoyad, string Rol);
public record GirisCevabi(string Token, DateTime BitisZamani, KullaniciDto Kullanici);

public class Not
{
    public int Id { get; set; }
    public int KullaniciId { get; set; }

    [Required(ErrorMessage = "Not metni boş olamaz.")]
    [StringLength(200, ErrorMessage = "Not en fazla 200 karakter olabilir.")]
    public string Metin { get; set; } = "";
}
