using System.Security.Claims;
using AuthApi.Models;
using AuthApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AuthApi.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(KullaniciDeposu kullanicilar, TokenServisi tokenServisi) : ControllerBase
{
    // POST api/auth/giris   → herkes çağırabilir
    [HttpPost("giris")]
    public ActionResult<GirisCevabi> Giris(GirisModel model)
    {
        var k = kullanicilar.Bul(model.KullaniciAdi);

        // GÜVENLİK: "Kullanıcı bulunamadı" ve "Şifre yanlış" için AYNI mesajı veriyoruz.
        // Farklı mesaj verirsek saldırgan hangi kullanıcı adlarının var olduğunu öğrenir.
        if (k is null || k.Sifre != model.Sifre)
            return Unauthorized(new { mesaj = "Kullanıcı adı veya şifre hatalı." });

        return tokenServisi.Uret(k);
    }

    // GET api/auth/ben   → sadece geçerli token ile
    // React sayfa yenilenince "elimdeki token hâlâ geçerli mi, ben kimim?" diye burayı sorar.
    [Authorize]
    [HttpGet("ben")]
    public ActionResult<KullaniciDto> Ben()
    {
        // User: token'dan okunan kimlik. Id'yi token'ın içindeki claim'den alıyoruz.
        var id = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var k = kullanicilar.Bul(id);
        if (k is null) return Unauthorized();
        return new KullaniciDto(k.Id, k.KullaniciAdi, k.AdSoyad, k.Rol);
    }
}
