// GİRİŞ NOKTASI: uygulama buradan başlar (C#'taki Program.cs gibi). Bu dosyayı değiştirmen gerekmez.
// Akış: index.html → main.jsx → App.jsx → diğer component'ler
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// index.html'deki boş <div id="root"> bulunur ve App component'i onun içine çizilir.
// StrictMode: hataları erken yakalamak için geliştirme sırasında component'leri iki kez çalıştırır.
// Bu yüzden console.log mesajlarını iki kez görebilirsin; yayınlanan sürümde bu olmaz.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
