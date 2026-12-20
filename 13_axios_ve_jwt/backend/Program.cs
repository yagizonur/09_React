// PROJE 13 — JWT ile kimlik doğrulama yapan Web API
//
// MVC projesinde (E-Ticaret/_eski_MVC) giriş yapınca sunucu tarayıcıya bir ÇEREZ (cookie) veriyordu.
// React + API dünyasında ise sunucu bir TOKEN (JWT) verir, React her istekte bu token'ı gönderir:
//
//   1) React  → POST /api/auth/giris {kullaniciAdi, sifre}
//   2) API    → şifre doğruysa imzalı bir token üretir:  "eyJhbGciOi..."
//   3) React  → token'ı localStorage'a kaydeder
//   4) React  → sonraki her istekte başlık ekler:  Authorization: Bearer eyJhbGciOi...
//   5) API    → [Authorize] olan action'larda token'ın imzasını ve süresini kontrol eder
//
// JWT üç parçadır: BAŞLIK.İÇERİK.İMZA  (https://jwt.io adresine yapıştırıp içini görebilirsiniz)
//   İçerik (claims) ŞİFRELİ DEĞİLDİR, herkes okuyabilir → içine asla şifre koymayın.
//   İmza sayesinde içerik DEĞİŞTİRİLEMEZ: biri rolünü "admin" yaparsa imza tutmaz, API reddeder.

using System.Text;
using AuthApi.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddSingleton<KullaniciDeposu>();
builder.Services.AddSingleton<NotDeposu>();
builder.Services.AddSingleton<TokenServisi>();

// "Gelen isteklerdeki kimliği JWT'den oku" diyoruz ve token'ın nasıl doğrulanacağını anlatıyoruz.
var jwt = builder.Configuration.GetSection("Jwt");
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(o =>
    {
        o.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,               // Token'ı BİZ mi ürettik?
            ValidIssuer = jwt["Yayinci"],
            ValidateAudience = true,             // Token BİZİM uygulamamız için mi?
            ValidAudience = jwt["Hedef"],
            ValidateLifetime = true,             // Süresi dolmuş mu?
            ClockSkew = TimeSpan.Zero,           // Varsayılan 5 dk tolerans var; derste net görülsün diye 0
            ValidateIssuerSigningKey = true,     // İmza bizim gizli anahtarımızla mı atılmış?
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwt["Anahtar"]!)),
        };
    });
builder.Services.AddAuthorization();

var app = builder.Build();

// Sıra önemli: önce "kimsin?" (Authentication), sonra "yetkin var mı?" (Authorization)
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();
app.Run();
