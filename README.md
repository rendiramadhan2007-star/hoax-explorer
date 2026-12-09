# Hoax Explorer — Frontend

Frontend untuk **Hoax Explorer**, aplikasi verifikasi berita/hoax berbasis AI.
Pengguna dapat mengirim URL artikel, teks berita, atau screenshot untuk diperiksa.

## Tech stack

- [React 19](https://react.dev/) + [Vite 8](https://vite.dev/)
- ESLint untuk linting
- CSS vanilla dengan design token (tema terang/gelap)

## Menjalankan

```bash
npm install
npm run dev      # jalankan dev server
npm run build    # build produksi ke dist/
npm run preview  # pratinjau hasil build
npm run lint     # cek kualitas kode
```

## Environment

Salin `.env.example` menjadi `.env`, lalu sesuaikan base URL backend:

```
VITE_API_BASE_URL=http://localhost:3000/api
```

Nilai ini dipakai oleh `src/services/api.js`.

## Struktur folder

```
HOAXEXPLORER/
├─ public/            Aset statis (favicon, dll)
├─ src/               Kode sumber aplikasi
│  ├─ components/
│  │  ├─ home/        Halaman Home (Hero, VerifyForm, Features)
│  │  ├─ how/         Halaman How It Works
│  │  ├─ layout/      Navbar
│  │  ├─ result/      Analysis result (hijau/kuning/merah)
│  │  ├─ common/      Komponen umum (LoadingState)
│  │  └─ icons/       Kumpulan ikon SVG
│  ├─ data/           Konten halaman (teks, daftar fitur/langkah)
│  ├─ hooks/          Custom hooks (useTheme)
│  ├─ services/       Komunikasi ke backend (api.js)
│  ├─ styles/         Design token & base style
│  ├─ assets/         Gambar/aset yang di-import
│  ├─ App.jsx / App.css
│  ├─ main.jsx
│  └─ index.css
├─ .env.example       Contoh variabel environment
├─ index.html         Entry HTML Vite
├─ package.json       Dependency & script npm
├─ vite.config.js     Konfigurasi Vite
├─ eslint.config.js   Konfigurasi ESLint
└─ README.md
```

## Integrasi backend

Form verifikasi memanggil `verifyContent()` di `src/services/api.js`:

- Endpoint: `POST {VITE_API_BASE_URL}/verify`
- Tipe `url` / `text` dikirim sebagai JSON: `{ "type": "url", "value": "..." }`
- Tipe `image` dikirim sebagai `multipart/form-data` dengan field `type` dan `file`
