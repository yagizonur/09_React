// GİRİŞ NOKTASI: uygulama buradan başlar (C#'taki Program.cs gibi).
//
// SARMALAMA SIRASI ÖNEMLİ: BrowserRouter > AuthProvider > App
//   AuthProvider, useNavigate kullanıyor; useNavigate de sadece BrowserRouter'ın İÇİNDE çalışır.
//   App ise useAuth ile kullanıcıya ulaşacağı için AuthProvider'ın içinde olmalı.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { AuthProvider } from "./context/AuthContext.jsx";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
