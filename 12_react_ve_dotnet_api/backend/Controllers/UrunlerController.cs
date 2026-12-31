using System.Drawing;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StokApi.Data;
using StokApi.Models;

namespace StokApi.Controllers;

    // GERÇEK HAYATTAN: Mağazadaki tezgâhtar. Müşterinin (React) isteğini alır, depoya (veritabanı) gider,
    // sonucu getirir. Dört işi vardır:
    //   GET    → "Neler var?"            listele
    //   POST   → "Bunu depoya ekle"      ekle
    //   PUT    → "Şunun bilgisini düzelt" güncelle
    //   DELETE → "Bunu kaldır"           sil
    //
    // [ApiController]: Eksik doldurulmuş formu geri çeviren tezgâhtar. Urun.cs'teki [Required], [Range]
    // kurallarına uymayan istek action'a hiç girmez; React'e 400 Bad Request ve hata mesajları döner.
    //
    // (StokContext db): veritabanı nesnesini ASP.NET Core kendisi verir (dependency injection).
    [ApiController]
    [Route("api/urunler")]
    public class UrunlerController(StokContext db) : ControllerBase
    {
        // GET api/urunler → bütün ürünler, en son eklenen en üstte
        [HttpGet]
        public async Task<List<Urun>> Listele()=> 
        await db.Urunler.OrderByDescending(u => u.Id).ToListAsync();

        // POST api/urunler → yeni ürün ekler
        [HttpPost]
        public async Task<ActionResult<Urun>> Ekle(Urun urun)
        {
            urun.Id = 0; // İstekte bir Id gelse bile yok say; Id'yi veritabanı verir.
            db.Urunler.Add(urun);
            await db.SaveChangesAsync();
            // 201 Created: "oluşturuldu". Kaydedilen ürünü (artık Id'si de var) React'e geri gönderiyoruz.
            return Created($"api/urunler/{urun.Id}", urun);
        }

        // PUT api/urunler/5 → 5 numaralı ürünü günceller. id adresten, yeni bilgiler gövdeden gelir.
        [HttpPut("{id}")]
        public async Task<ActionResult<Urun>> Guncelle(int id, Urun yeni)
        {
            var urun = await db.Urunler.FindAsync(id);
            if(urun is null) return NotFound();

            urun.Ad = yeni.Ad;
            urun.Kategori = yeni.Kategori;
            urun.Fiyat = yeni.Fiyat;
            urun.Stok = yeni.Stok;
            await db.SaveChangesAsync();
            return urun;
        }

        // DELETE api/urunler/5 → 5 numaralı ürünü siler
        [HttpDelete("{id}")]
        public async Task<IActionResult> Sil(int id)
        {
            var urun = await db.Urunler.FindAsync(id);
            if(urun is null) return NotFound();

            db.Urunler.Remove(urun);
            await db.SaveChangesAsync();
            return NoContent(); // 204: "tamam, sildim; gönderecek bir veri yok"
        }
    }

