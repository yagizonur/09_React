using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AuthApi.Controllers;

// GERÇEK HAYATTAN: Yönetim katının kapısı. Ziyaretçi kartınız geçerli olsa bile
// üzerinde "yönetici" yazmıyorsa kapı açılmaz.
//
// Roles = "admin" → sadece giriş yapmış olmak yetmez, token'da rolün "admin" olması da gerekir.
// İki hata kodunu karıştırmayın:
//   401 Unauthorized → "Kartınız yok veya geçersiz" (token yok / geçersiz / süresi dolmuş)
//   403 Forbidden    → "Kartınız geçerli ama bu kata yetkiniz yok" (token geçerli, rol admin değil)
[Authorize(Roles = "admin")]
[ApiController]
[Route("api/admin")]
public class AdminController : ControllerBase
{
    [HttpGet("rapor")]
    public object Rapor() => new
    {
        sunucuZamani = DateTime.Now,
        aktifKullanici = User.Identity!.Name,
        mesaj = "Bu bilgiyi sadece admin rolündekiler görebilir.",
    };
}
