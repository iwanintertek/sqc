# Lab Control Chart — Statistical Quality Control (SQC) System

Sistem Pemantauan Peta Kendali Kualitas Mutu Laboratorium (*Statistical Quality Control / SQC*) Full-Stack yang terintegrasi secara real-time dengan Google Sheets, dilengkapi Grafik Levey-Jennings interaktif, evaluasi otomatis multi-aturan Westgard, pengingat frekuensi pengujian berkala, dan generator formulir rekaman mutu PDF standar ISO/IEC 17025.

---

## 🌟 Fitur Utama

1. **Dashboard Utama SQC**:
   - 4 Kartu KPI Mutu: Total Parameter, Parameter Melanggar Westgard, Jadwal Uji Overdue, dan Waktu Sinkronisasi Terakhir.
   - **Slideshow Rotasi Otomatis (Auto Carousel)**: Visualisasi Levey-Jennings berganti otomatis tiap 5 detik dengan kontrol Play/Pause, Next/Prev, dan tombol langsung ke analisis bagan.
   - **Bento Grid 2 Kolom**:
     - *Kiri*: Daftar Pelanggaran Multi-Aturan Westgard seluruh parameter (Search, Filter Semua/Rejection/Warning, Sortir).
     - *Kanan*: Pengingat Frekuensi Pengujian (*Weekly*, *2 Weeks*, *Monthly*) dengan kalkulasi selisih hari & indikator status `OVERDUE` vs `ON SCHEDULE`.

2. **Bagan & Statistik Interaktif**:
   - Status Evaluasi 3 Titik Terakhir (`IN CONTROL`, `WARNING`, `OUT OF CONTROL`).
   - 4 Kartu Statistik Mutu: Mean ($x̄$), Standar Deviasi Sample ($s$), Koefisien Variasi Presisi ($\%CV$), dan Run $N$ (Min/Max).
   - Grafik Interaktif Recharts dengan 7 batas referensi ($+3SD$, $+2SD$, $+1SD$, $CL$, $-1SD$, $-2SD$, $-3SD$).
   - Titik berkode warna: Biru (Normal), Oranye dengan cincin putus-putus (Warning), dan Merah dengan cincin berdenyut (Rejection).
   - Custom Tooltip interaktif dengan detail Z-Score dan pelanggaran Westgard.

3. **Mesin Evaluasi Multi-Aturan Westgard**:
   - `1-3s` (Rejection): 1 titik melebihi $Mean \pm 3SD$ (Random Error parah).
   - `2-2s` (Rejection): 2 titik berurutan di sisi yang sama melampaui $\pm 2SD$ (Systematic Error).
   - `R-4s` (Rejection): Selisih antara 2 titik berurutan $> 4SD$ (Random Error ekstrem).
   - `4-1s` (Warning): 4 titik berurutan di sisi yang sama melampaui $\pm 1SD$ (Pergeseran bias sistematis).
   - `10-x` (Warning): 10 titik berurutan berada di satu sisi garis Mean (Pergeseran rata-rata jangka panjang).

4. **Generator Formulir PDF Standar Laboratorium (`QCFormPDFModal` + `pdfGenerator.ts`)**:
   - Format standar A4 Portrait dengan aksen warna brand `#FFCC4D` (gold/kuning) dan `#133458` (navy).
   - **2 Mode Cetak**:
     - *Formulir Rekaman Terisi*: Riwayat lengkap data, Z-Score, status, catatan analis, dan plot grafik Levey-Jennings.
     - *Formulir Kosong (Blank Form)*: Formulir siap tulis tangan (8-25 baris, default 16) dengan 20 penanda Run # untuk diplot manual teknisi.
   - Header 3 Kolom: Logo perusahaan profesional fit dalam kotak putih, judul dokumen, dan metadata (No. Dok, Revisi, Tgl Terbit, Halaman).
   - Tabel Spesifikasi Parameter & Batas Kontrol.
   - Grafik Vektor Levey-Jennings yang digambar langsung dengan API `jsPDF`.
   - Kotak Pedoman Singkat Aturan Westgard.
   - Tabel Pengesahan 3 Kolom (*Dibuat / Diuji*, *Diperiksa / Diverifikasi*, *Disetujui*) lengkap dengan dropdown jabatan standar & opsi input manual kustom.

5. **Perekaman Hasil QC Baru**:
   - Form input cepat terisi otomatis dari seleksi filter aktif.
   - Prediksi instan Z-score sebelum disimpan.
   - Sinkronisasi Webhook Google Apps Script (`mode: no-cors`) dengan fallback otomatis ke Simulasi Lokal.

6. **Log Audit Data Mentah**:
   - Tabel riwayat run pengujian lengkap dengan filter status dan pencarian analis.
   - Tombol **Unduh CSV** dan **Unduh Form PDF**.

7. **Keamanan & Proteksi Otorisasi**:
   - Login diverifikasi di server (`/api/auth/login`), password di-hash scrypt, sesi berupa cookie httpOnly bertanda tangan HMAC (berlaku 12 jam). Tidak ada kredensial bawaan.
   - Peran: `admin` (Administrator QC), `analis` (Analis QC), `viewer` (Peninjau). Tab Pengaturan hanya untuk admin (ditegakkan di server); tab Input QC disembunyikan untuk viewer.
   - Konfigurasi Google Sheets disimpan di server (`DATA_DIR/settings.json`), bukan di browser.
   - Pembatasan percobaan login gagal (per IP & per akun, 15 menit).

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4
- **Visualisasi & Ikon**: `recharts`, `lucide-react`
- **Generator PDF**: `jspdf`, `jspdf-autotable`
- **Backend Proxy Server**: Express.js (`server.ts`)
- **Desain UI**: Dark Modern Glassmorphism (`bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900`), Font `Inter`, `Space Grotesk`, dan `JetBrains Mono`.

---

## 🚀 Menjalankan Aplikasi

### Mode Pengembangan (Development)
```bash
npm install
npm run dev
```
Akses di browser: `http://localhost:3000`

### Mode Produksi (Production)
```bash
npm run build
npm start
```

### Domain Produksi
- Domain utama: `https://petro-sqc.vectorsync.web.id` (Dokploy app `sqc-web`, di belakang Cloudflare).
- Domain lama `sqc.vector-intertek.web.id` tetap terpasang di Dokploy; `server.ts` menjawab request ke domain itu dengan redirect permanen **301** ke domain baru (path & query ikut). Atur lewat env `PUBLIC_HOST` dan `OLD_HOSTS` (dipisah koma). Fitur Redirect Dokploy tidak dipakai karena Traefik menjawab 308.

### Variabel Lingkungan

| Variabel | Wajib | Keterangan |
|---|---|---|
| `SESSION_SECRET` | Ya (production) | Minimal 32 karakter; kunci tanda tangan cookie sesi. |
| `INITIAL_ADMIN_USERNAME` / `INITIAL_ADMIN_PASSWORD` | Saat pertama kali | Membuat admin pertama jika belum ada pengguna (password ≥ 8 karakter). |
| `DATA_DIR` | Tidak | Folder data persisten (default `./data` → `/app/data` di Docker). Pasang sebagai volume. |
| `HUB_KEY` | Tidak | Mengaktifkan connector Command Center di `/hub-api/v1` (+ pemindaian notifikasi tiap 10 menit). |
| `PUBLIC_URL` | Tidak | URL publik untuk tautan notifikasi (default `https://petro-sqc.vectorsync.web.id`). |
| `TRUST_PROXY` | Tidak | Nilai `trust proxy` Express (default `loopback, linklocal, uniquelocal`). |

### Docker
```bash
docker build -t lab-control-chart .
docker run -p 3000:3000 -v sqc-data:/app/data \
  -e SESSION_SECRET=... -e INITIAL_ADMIN_USERNAME=... -e INITIAL_ADMIN_PASSWORD=... lab-control-chart
```
