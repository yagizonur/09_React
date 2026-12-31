/**
 * KartOkut — farklı kartlarla üç kapıyı deneyip 200, 401 ve 403'ü gösterir
 *
 * Bu dosya dersin konusu değil, konuyu ekranda anlatmak için var. Gerçek istek atmaz;
 * gerçeğini alttaki 1. örnekte deneyeceksin.
 */
import { useState } from "react";
import "./sahne.css";

const KARTLAR = [
  { id: "yok", ad: "Kartım yok", rol: null },
  { id: "uye", ad: "Ayşe'nin kartı", rol: "uye" },
  { id: "admin", ad: "Yöneticinin kartı", rol: "admin" },
];

const KAPILAR = [
  { ad: "Giriş salonu", adres: "/auth/giris", kural: "Herkese açık" },
  { ad: "Dolap odası", adres: "/notlar", kural: "Kart gerekli" },
  { ad: "Yönetim katı", adres: "/admin/rapor", kural: "Yönetici kartı gerekli" },
];

// Sunucunun kapıda yaptığı kontrol
function okut(rol, sira) {
  if (sira === 0) return { kod: 200, yazi: "Buyurun." };
  if (!rol) return { kod: 401, yazi: "Kartınız yok, danışmaya gidin." };
  if (sira === 2 && rol !== "admin") return { kod: 403, yazi: "Kartınız geçerli ama bu kata yetmiyor." };
  return { kod: 200, yazi: "Buyurun." };
}

function KartOkut() {
  const [secili, setSecili] = useState("yok");
  const kart = KARTLAR.find(k => k.id === secili);

  return (
    <div className="kapilar-kutu">
      <div>
        {KARTLAR.map(k => (
          <button key={k.id} className={k.id === secili ? "secili" : ""} onClick={() => setSecili(k.id)}>{k.ad}</button>
        ))}
      </div>

      <div className="ekran">
        {kart.rol
          ? <>Authorization: Bearer eyJhbGciOi...   <b>rol: {kart.rol}</b></>
          : "Authorization satırı yok"}
      </div>

      <div className="kapilar" aria-live="polite">
        {KAPILAR.map((k, i) => {
          const sonuc = okut(kart.rol, i);
          return (
            <div key={k.ad} className={sonuc.kod === 200 ? "durak acik" : "durak hatali"}>
              <span className="kapi">{sonuc.kod === 200 ? "✅" : "⛔"}</span>
              <strong>{k.ad}</strong>
              <small>{k.kural}</small>
              <span className={sonuc.kod === 200 ? "rozet yesil" : "rozet kirmizi"}>{sonuc.kod}</span>
              <p>{sonuc.yazi}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default KartOkut;
