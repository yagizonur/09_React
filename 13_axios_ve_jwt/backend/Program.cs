// PROJE 13 — JWT ile kimlik doğrulama yapan Web API
//
// SORUN: API her isteği baştan karşılar, az önce giriş yaptığınızı hatırlamaz.
//        Bu yüzden her istekte "ben kimim" bilgisini kanıtlamak gerekir.
//
// GERÇEK HAYATTAN: İŞ MERKEZİNDE ZİYARETÇİ KARTI
//   Danışmada kimliğinizi BİR KEZ gösterirsiniz, size bir ziyaretçi kartı verilir. Sonra her kapıda
//   kimlik değil kartı okutursunuz. Kartta adınız ve girebileceğiniz bölümler yazar, gün sonunda geçersiz olur.
//     Danışma                  → POST /api/auth/giris
//     Ziyaretçi kartı          → token (JWT)
//     Kapıdaki kart okuyucu    → [Authorize]
//     Karttaki hologram        → imza: kart sahteyse veya üzerinde oynanmışsa anlaşılır
//
// MVC projesinde (E-Ticaret/_eski_MVC) bu işi tarayıcıya verilen ÇEREZ (cookie) yapıyordu.
// Burada sunucu bir TOKEN (JWT) verir, React her istekte onu gönderir:
//
//   1) React  → POST /api/auth/giris {kullaniciAdi, sifre}
//   2) API    → şifre doğruysa imzalı bir token üretir:  "eyJhbGciOi..."
//   3) React  → token'ı localStorage'a kaydeder
//   4) React  → sonraki her istekte başlık ekler:  Authorization: Bearer eyJhbGciOi...
//   5) API    → [Authorize] olan action'larda token'ın imzasını ve süresini kontrol eder
//
// JWT üç parçadır: BAŞLIK.İÇERİK.İMZA  (https://jwt.io adresine yapıştırıp içini görebilirsiniz)
//   Başlık → hangi imza yönteminin kullanıldığı
//   İçerik → kullanıcı bilgileri (claims). ŞİFRELİ DEĞİLDİR, herkes okuyabilir → içine asla şifre koymayın.
//   İmza   → sadece sunucunun bildiği gizli anahtarla üretilir. Biri içerikte rolünü "admin" yaparsa
//            yeni içeriğe uygun imzayı üretemez; API imzanın tutmadığını görür ve reddeder.

using System.Text;
using AuthApi.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);

// AddSingleton: uygulama boyunca tek bir nesne kullanılır. Veriler bellekte durduğu için gerekli;
// her istekte yeni nesne oluşsaydı eklenen notlar kaybolurdu.
builder.Services.AddControllers();
builder.Services.AddSingleton<KullaniciDeposu>();
builder.Services.AddSingleton<NotDeposu>();
builder.Services.AddSingleton<TokenServisi>();

// "Gelen isteklerdeki kimliği JWT'den oku" diyoruz ve token'da nelerin kontrol edileceğini yazıyoruz.
// Kontrollerden biri bile tutmazsa token geçersiz sayılır → 401. Değerler appsettings.json'daki "Jwt" bölümünde.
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
            ClockSkew = TimeSpan.Zero,           // Normalde süre dolduktan sonra 5 dk daha kabul edilir; derste net görülsün diye 0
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
