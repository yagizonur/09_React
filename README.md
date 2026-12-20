# 08 — React

Kurulum adımları için `kurulum.txt` dosyasına bakın. Her projede:

```bash
npm install
npm run dev
```

| Klasör | Konu | Öne çıkanlar |
|---|---|---|
| 01_javascript | Modern JavaScript | let/const, arrow function, destructuring, spread, map/filter |
| 02_jsx_ve_components | JSX ve component | İlk component'ler |
| 03_props | Props | Component'e veri göndermek |
| 04_state | State | useState, fonksiyonlu güncelleme |
| 05_events | Olaylar | onClick, onChange |
| 06_kosullar_ve_listeler | Koşullar ve listeler | `&&`, `? :`, `map`, `key` |
| 07_formlar | Formlar | Kontrollü input |
| 08_useeffect_ve_api | useEffect ve API | Veri çekmenin 3 durumu |
| **09_useref_usememo_custom_hook** | useRef, useMemo, custom hook | DOM'a erişim, önbellek, `useFetch`, `useLocalStorage`, `useDebounce` |
| **10_react_router** | React Router | Sayfalar, `:id`, `?kategori=`, korumalı rota, 404 |
| **11_context_ve_usereducer** | Context API ve useReducer | Prop drilling, global sepet, reducer, kupon |
| 12_react_ve_dotnet_api | React + .NET Web API | Stok yönetimi (CRUD, proxy, axios). Ön koşul: 06_MVC/13_Web_API_Giris |
| **13_axios_ve_jwt** | Axios interceptor ve JWT | .NET JWT API, token, 401/403, rol kontrolü |

Kalın olanlar yeni eklenen derslerdir. 12 ve 13 numaralı projelerde iki klasör vardır:

```bash
# 1. terminal
cd backend
dotnet run

# 2. terminal
cd frontend
npm install
npm run dev
```

Sonraki bölüm: **09_ETicaret_Proje**. MVC ile yaptığımız e-ticaret sitesi, bu bölümde öğrendiklerimizle React + Web API olarak yeniden yazılıyor.
