# HOAX EXPLORER — FRONTEND

Frontend repository untuk aplikasi **Hoax Explorer**, sebuah aplikasi web yang membantu pengguna mengeksplorasi dan membandingkan informasi atau berita yang diragukan melalui bantuan Artificial Intelligence (AI).

Frontend bertanggung jawab menyediakan antarmuka pengguna, menerima input berita, mengirim permintaan analisis ke backend, serta menampilkan hasil pencarian dan analisis secara transparan.

## 1. Tech Stack

| Teknologi | Fungsi |
|---|---|
| React.js | Framework untuk membangun antarmuka pengguna. |
| Vite | Development server dan build tool. |
| JavaScript | Bahasa pemrograman utama. |
| CSS | Mengatur tampilan dan styling aplikasi. |
| Axios / Fetch API | Mengirim HTTP Request ke backend. |
| Git & GitHub | Version control dan kolaborasi tim. |

## 2. Fitur Frontend

Frontend dikembangkan untuk mendukung fitur utama berikut:

- **Input Berita:** Menerima teks berita atau URL yang ingin diperiksa.
- **Loading State:** Menampilkan indikator ketika backend sedang memproses analisis.
- **Hasil Ekstraksi Klaim:** Menampilkan klaim utama yang berhasil diidentifikasi AI.
- **Search Results:** Menampilkan berita dan sumber yang ditemukan selama proses pencarian.
- **Evidence Comparison:** Menampilkan perbandingan klaim dengan informasi dari berbagai sumber.
- **Similarity Indicator:** Menampilkan indikator kemiripan isi antara informasi pengguna dan sumber yang ditemukan.
- **Search Transparency:** Menampilkan query pencarian dan proses penelusuran.
- **Critical Insights:** Menampilkan pertanyaan atau insight untuk mendorong pengguna berpikir kritis.

## 3. Arsitektur Frontend

Frontend berkomunikasi dengan backend menggunakan HTTP Request dengan format JSON.

```text
USER
  |
  v
REACT (FRONTEND)
  |
  | HTTP Request
  v
EXPRESS (BACKEND)
  |
  | JSON Response
  v
REACT (FRONTEND)
  |
  v
DISPLAY RESULTS
```

Frontend tidak berkomunikasi langsung dengan OpenAI API maupun Tavily Search API. Seluruh proses tersebut ditangani oleh backend.

## 4. Project Structure

Struktur folder frontend yang direncanakan:

```text
frontend/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │
│   ├── pages/
│   │
│   ├── services/
│   │
│   ├── hooks/
│   │
│   ├── styles/
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

**Keterangan:**

| Folder/File | Keterangan |
|---|---|
| `assets/` | Gambar, ikon, dan aset lainnya. |
| `components/` | Komponen UI yang dapat digunakan berulang kali. |
| `pages/` | Halaman utama aplikasi. |
| `services/` | Fungsi komunikasi dengan backend API. |
| `hooks/` | Custom React Hooks jika diperlukan. |
| `styles/` | File CSS. |
| `App.jsx` | Komponen utama aplikasi. |
| `main.jsx` | Entry point aplikasi React. |

Struktur ini merupakan rancangan awal dan dapat disesuaikan selama pengembangan.

## 5. Installation & Setup

### Requirements

Pastikan perangkat sudah memiliki:

- Node.js (versi LTS).
- npm.
- Git.
- Visual Studio Code (disarankan).

### Clone Repository

```bash
git clone https://github.com/mediocker/fe-team.git

cd fe-team
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Buka alamat berikut melalui browser:

```text
http://localhost:5173
```

## 6. Environment Variables

Buat file `.env` di root folder frontend.

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Variabel tersebut digunakan untuk menentukan alamat backend yang akan diakses frontend.

**Catatan keamanan:**
- Jangan menyimpan API Key OpenAI atau Tavily di frontend.
- Jangan mengunggah file `.env` ke GitHub.
- Gunakan `.env.example` sebagai template konfigurasi.

## 7. Backend API Integration

Frontend akan berkomunikasi dengan backend melalui endpoint yang disepakati bersama.

### Analyze Information

**Endpoint:** `POST /api/analyze`

Request:

```json
{
  "text": "Informasi yang ingin diperiksa"
}
```

Response akan berisi data hasil analisis, meliputi:

- Klaim utama.
- Query pencarian.
- Daftar sumber berita.
- Kutipan dan hubungan bukti dengan klaim.
- Indikator similarity.
- Critical insights.

**Catatan:** Struktur final request dan response akan disesuaikan dengan API Contract dari repository backend.

## 8. Development Workflow

Seluruh pengembangan dilakukan menggunakan Git dan GitHub.

Alur kerja:

1. Clone repository.
2. Buat branch sesuai fitur yang dikerjakan.
3. Implementasikan perubahan.
4. Commit perubahan.
5. Push branch ke GitHub.
6. Buat Pull Request untuk pemeriksaan.
7. Merge setelah mendapatkan persetujuan.

Contoh penamaan branch:

```text
main
develop
feature/homepage
feature/search-input
feature/result-dashboard
feature/source-list
feature/evidence-comparison
```

Contoh perintah Git:

```bash
git checkout -b feature/nama-fitur

git add .

git commit -m "feat: menambahkan fitur"

git push origin feature/nama-fitur
```

## 9. Available Scripts

| Command | Fungsi |
|---|---|
| `npm install` | Menginstal dependencies. |
| `npm run dev` | Menjalankan development server. |
| `npm run build` | Membuat production build. |
| `npm run preview` | Melihat hasil production build secara lokal. |

## 10. Development Notes

Beberapa ketentuan selama pengembangan:

1. Gunakan komponen React agar kode lebih modular dan mudah dikelola.
2. Pisahkan fungsi komunikasi API dari komponen UI.
3. Gunakan struktur response backend sebagai acuan untuk menampilkan data.
4. Pastikan setiap proses memiliki loading state dan error handling.
5. Buat tampilan responsif untuk desktop dan mobile.
6. Jangan menampilkan skor similarity sebagai tingkat kebenaran berita.
7. Pastikan sumber berita memiliki tautan menuju artikel aslinya.

---

**HOAX EXPLORER — FRONTEND TEAM**

*Explore Information. Compare Evidence. Think Critically.*
