using System.Security.Claims;
using AuthApi.Models;
using AuthApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AuthApi.Controllers;

// [Authorize] controller'ın üstünde → içindeki TÜM action'lar token ister.
// Token yoksa veya geçersizse action'a hiç girilmez, 401 Unauthorized döner.
[Authorize]
[ApiController]
[Route("api/notlar")]
public class NotlarController(NotDeposu notlar) : ControllerBase
{
    // Kullanıcı Id'si React'ten GELMEZ, token'dan okunur. Böylece kimse başkasının notlarını isteyemez.
    private int KullaniciId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

    [HttpGet]
    public List<Not> Listele() => notlar.KullanicininNotlari(KullaniciId);

    [HttpPost]
    public ActionResult<Not> Ekle(Not not) => notlar.Ekle(KullaniciId, not.Metin.Trim());

    [HttpDelete("{id}")]
    public IActionResult Sil(int id) => notlar.Sil(KullaniciId, id) ? NoContent() : NotFound();
}
