using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using AuthApi.Models;
using Microsoft.IdentityModel.Tokens;

namespace AuthApi.Services;

// Giriş başarılı olunca kullanıcı için imzalı bir JWT üretir.
public class TokenServisi(IConfiguration config)
{
    public GirisCevabi Uret(Kullanici k)
    {
        var jwt = config.GetSection("Jwt");
        var bitis = DateTime.UtcNow.AddMinutes(jwt.GetValue<int>("SureDakika"));

        // Claims: token'ın içine yazılan bilgiler. API bunları her istekte User.Claims ile okur.
        var claims = new List<Claim>
        {
            new(ClaimTypes.NameIdentifier, k.Id.ToString()),
            new(ClaimTypes.Name, k.KullaniciAdi),
            new(ClaimTypes.Role, k.Rol),          // [Authorize(Roles = "admin")] bunu kontrol eder
            new("adSoyad", k.AdSoyad),
        };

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
