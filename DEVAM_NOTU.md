# Devam notu: açıklamaları gerçek hayat örnekleriyle zenginleştirmek

Son güncelleme: 31.12.2026

## İstek

Kod açıklamaları daha açıklayıcı olsun, gerçek hayat örneklerine dayansın ama kolay anlaşılsın.

## Durum: 13 dersin hepsi yapıldı

| Ders | Ana örnek |
|---|---|
| 01 JavaScript | Mahalle bakkalı |
| 02 JSX ve component | Lego |
| 03 Props | Kahvecide bardağa yazılan isim |
| 04 State | Maç skor tabelası |
| 05 Olaylar | Kapı zili |
| 06 Koşullar ve listeler | Tiyatro vestiyeri |
| 07 Formlar | Garsonun sipariş defteri |
| 08 useEffect ve API | Restoranda sipariş |
| 09 useRef, useMemo, custom hook | Muhasebe bürosu |
| 10 React Router | Büyük bir bina |
| 11 Context ve useReducer | Banka şubesi |
| 12 React + .NET API | Mağaza ve depo |
| 13 Axios ve JWT | İş merkezinde ziyaretçi kartı |

## Kontroller

- Kodun açıklamalar dışında aynı kaldığı denetlendi (bilerek düzeltilen 5 küçük hata hariç).
- Bütün React projeleri ve iki .NET API'si derleniyor, ESLint temiz.
- Sayfalar tarayıcıda açılıp denenmedi.

## Yeni açıklama yazarken

1. Her dersin tek ana örneği var; o dersin dosyalarında başka örnek kullanma.
2. Sıra: "Gerçek hayattan", sonra "Kodda".
3. Örneğin tutmadığı bir yer varsa tek cümleyle belirt.
4. Kısa tut; eklerken eskiyi de kısalt.

## Kalan

- [ ] Dersleri okuyup anlaşılmayan yerleri işaretlemek
- [ ] Değişiklikleri commit etmek (bu not yazılırken edilmemişti)
