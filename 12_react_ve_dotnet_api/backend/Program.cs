using Microsoft.EntityFrameworkCore;
using StokApi.Data;

var builder = WebApplication.CreateBuilder(args);

// SERVİSLER: controller'ları ve veritabanı bağlantısını tanıt.
// "StokDB" bağlantı adresi appsettings.json dosyasında yazılıdır.
builder.Services.AddControllers();
builder.Services.AddDbContext<StokContext>(o => 
    o.UseSqlServer(builder.Configuration.GetConnectionString("StokDB")));

var app = builder.Build();

// EnsureCreated: veritabanı YOKSA onu, tabloları ve örnek veriyi oluşturur; varsa hiçbir şey yapmaz.
// Derste kolaylık olsun diye migration yerine bunu kullanıyoruz. Bu yüzden Urun.cs'e sonradan alan
// eklerseniz tablo kendiliğinden değişmez; veritabanını silip yeniden oluşturmanız gerekir.
using(var scope = app.Services.CreateScope())
{
    scope.ServiceProvider.GetRequiredService<StokContext>().Database.EnsureCreated();
}

// Gelen istekleri [Route] adreslerine göre controller'lara yönlendir ve uygulamayı başlat.
app.MapControllers();
app.Run();

