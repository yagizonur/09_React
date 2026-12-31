using System.Security.Claims;
using AuthApi.Models;
using AuthApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AuthApi.Controllers;

// GERÇEK HAYATTAN: Kişisel dolapların olduğu oda. Kapıda kart okutulur, sadece kendi dolabınız açılır.
//
// [Authorize] controller'ın üstünde → içindeki TÜM action'lar token ister.
// Token yoksa veya geçersizse action'a hiç girilmez, 401 Unauthorized döner.
[Authorize]
[ApiController]
[Route("api/notlar")]
public class NotlarController(NotDeposu notlar) : ControllerBase
{
    // Kullanıcı Id'sini React'in göndermesini İSTEMİYORUZ, token'dan okuyoruz.
    // React gönderseydi biri isteği değiştirip "ben 1 numarayım" diyebilir, başkasının notlarını görürdü.
    // Token'ın içi ise değiştirilemez; değişirse imza bozulur ve API reddeder.
    private int KullaniciId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

    [HttpGet]
    public List<Not> Listele() => notlar.KullanicininNotlari(KullaniciId);

    [HttpPost]
    public ActionResult<Not> Ekle(Not not) => notlar.Ekle(KullaniciId, not.Metin.Trim());

    // Silindiyse 204; not yoksa veya bu kullanıcıya ait değilse 404
    [HttpDelete("{id}")]
    public IActionResult Sil(int id) => notlar.Sil(KullaniciId, id) ? NoContent() : NotFound();
}
