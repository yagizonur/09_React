// GİRİŞ NOKTASI (C#'taki Program.cs gibi).
// Akış: index.html → main.jsx → App.jsx → diğer component'ler
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import "./index.css";

// YENİ: BrowserRouter tüm uygulamayı sarar. Adres çubuğunu dinler ve
// içindeki <Routes>, <Link>, useNavigate gibi her şeyin çalışmasını sağlar.
// Bir uygulamada sadece BİR KEZ, en dışta kullanılır.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
