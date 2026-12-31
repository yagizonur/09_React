/**
 * SilButonu — alt component'ten üst component'e haber vermek
 *
 * GERÇEK HAYATTAN
 *   Zile basan kişi kapıyı kendisi açamaz; sadece "geldim" der. Kapıyı ev sahibi açar.
 *   Zil de içeride ne olacağını bilmez. Bu yüzden aynı zil her eve takılabilir.
 *
 *     Zil          → SilButonu
 *     Ev sahibi    → App ("mesaj" state'i onundur)
 *     Zilin kablosu → onSil prop'u
 *
 * KODDA
 *   App:        <SilButonu onSil={handleSil} />    → "Basılırsa benim handleSil'imi çağır"
 *   SilButonu:  <button onClick={onSil}>           → Basılınca App'in fonksiyonu çalışır
 *
 *   handleSil App'in içinde yazıldığı için App'in state'ini değiştirebilir.
 *   Aynı buton ürün, görev veya yorum silmek için kullanılabilir; kararı hep üst component verir.
 *
 * C# BENZETMESİ: SilButonu'nun "Sil" event'i var, App ona abone oluyor.
 */

function SilButonu({onSil}) {
    // onSil zaten bir fonksiyon; onClick'e doğrudan verebiliriz.
    return <button onClick={onSil}>🗑️ Sil</button>
}

export default SilButonu;