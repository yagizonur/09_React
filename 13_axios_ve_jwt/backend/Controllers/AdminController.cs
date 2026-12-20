using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AuthApi.Controllers;

// Roles = "admin" → token geçerli olsa bile içinde role=admin claim'i yoksa 403 Forbidden döner.
//   401 Unauthorized → "Seni tanımıyorum" (token yok / geçersiz / süresi dolmuş)
//   403 Forbidden    → "Seni tanıyorum ama buraya yetkin yok"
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
