using System.Collections.Concurrent;
using AuthApi.Models;

namespace AuthApi.Services;

// Bu derste konu JWT olduğu için veritabanı kullanmıyoruz; veriler bellekte tutulur.
// API yeniden başlatılınca notlar sıfırlanır. (Veritabanı için Proje 12'ye ve E-Ticaret projesine bakın.)
//
// Aynı anda birden fazla istek gelebilir. NotDeposu'ndaki ConcurrentDictionary ve Interlocked,
// iki istek aynı anda not eklerse verilerin karışmasını ve aynı Id'nin iki kez verilmesini önler.

public class KullaniciDeposu
{
    private readonly List<Kullanici> _kullanicilar =
    [
        new() { Id = 1, KullaniciAdi = "admin", AdSoyad = "Yönetici Kullanıcı", Sifre = "Admin123.", Rol = "admin" },
        new() { Id = 2, KullaniciAdi = "ayse", AdSoyad = "Ayşe Yılmaz", Sifre = "Ayse123.", Rol = "uye" },
    ];

    public Kullanici? Bul(string kullaniciAdi) =>
        _kullanicilar.FirstOrDefault(k => k.KullaniciAdi.Equals(kullaniciAdi, StringComparison.OrdinalIgnoreCase));

    public Kullanici? Bul(int id) => _kullanicilar.FirstOrDefault(k => k.Id == id);
}

public class NotDeposu
{
    private readonly ConcurrentDictionary<int, Not> _notlar = new();
    private int _sonId;

    public List<Not> KullanicininNotlari(int kullaniciId) =>
        _notlar.Values.Where(n => n.KullaniciId == kullaniciId).OrderByDescending(n => n.Id).ToList();

    public Not Ekle(int kullaniciId, string metin)
    {
        var not = new Not { Id = Interlocked.Increment(ref _sonId), KullaniciId = kullaniciId, Metin = metin };
        _notlar[not.Id] = not;
        return not;
    }

    // Sadece notun SAHİBİ silebilir. Üç koşul sırayla kontrol edilir, biri tutmazsa false döner:
    //   not var mı?  →  bu kullanıcının mı?  →  silinebildi mi?
    public bool Sil(int kullaniciId, int notId) =>
        _notlar.TryGetValue(notId, out var not) && not.KullaniciId == kullaniciId && _notlar.TryRemove(notId, out _);
}
