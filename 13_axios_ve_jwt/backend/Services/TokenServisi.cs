using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using AuthApi.Models;
using Microsoft.IdentityModel.Tokens;

namespace AuthApi.Services;

// GERÇEK HAYATTAN: Danışmadaki kart yazıcısı. Karta adınızı, yetkinizi ve son geçerlilik zamanını
// basar, üzerine de taklit edilemeyen hologramı (imza) yapıştırır.
//
// KODDA: Giriş başarılı olunca kullanıcı için imzalı bir JWT üretir. Adımlar:
//   1) Bitiş zamanını hesapla   2) Token'a yazılacak bilgileri hazırla
//   3) Gizli anahtarla imzala   4) Metne çevirip ("eyJ...") React'e gönderilecek cevabı oluştur
public class TokenServisi(IConfiguration config)
{
    public GirisCevabi Uret(Kullanici k)
    {
        var jwt = config.GetSection("Jwt");
        var bitis = DateTime.UtcNow.AddMinutes(jwt.GetValue<int>("SureDakika"));

        // Claim ("iddia"): token'ın içine yazılan tek bir bilgi, ör. "adı ayse", "rolü uye".
        // API sonraki isteklerde bunları User üzerinden okur, tekrar depoya bakması gerekmez.
        var claims = new List<Claim>
        {
            new(ClaimTypes.NameIdentifier, k.Id.ToString()),
            new(ClaimTypes.Name, k.KullaniciAdi),
            new(ClaimTypes.Role, k.Rol),          // [Authorize(Roles = "admin")] bunu kontrol eder
            new("adSoyad", k.AdSoyad),
        };

        // İmza bu gizli anahtarla atılır. Program.cs'te aynı anahtarla kontrol edilir.
        var anahtar = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwt["Anahtar"]!));
        var token = new JwtSecurityToken(
            issuer: jwt["Yayinci"],
            audience: jwt["Hedef"],
            claims: claims,
            expires: bitis,
            signingCredentials: new SigningCredentials(anahtar, SecurityAlgorithms.HmacSha256));

        return new GirisCevabi(
            new JwtSecurityTokenHandler().WriteToken(token),
            bitis,
            new KullaniciDto(k.Id, k.KullaniciAdi, k.AdSoyad, k.Rol));
    }
}
