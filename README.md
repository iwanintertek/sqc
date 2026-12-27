# Lab Control Chart — Statistical Quality Control (SQC) System

Sistem Pemantauan Peta Kendali Kualitas Mutu Laboratorium (*Statistical Quality Control / SQC*) Full-Stack dengan database PostgreSQL dan penyimpanan objek RustFS, dilengkapi Grafik Levey-Jennings interaktif, evaluasi otomatis multi-aturan Westgard, pengingat frekuensi pengujian berkala, dan generator formulir rekaman mutu PDF standar ISO/IEC 17025.

---

## 🌟 Fitur Utama

1. **Dashboard Utama SQC**:
   - 4 Kartu KPI Mutu: Total Parameter, Parameter Melanggar Westgard, Jadwal Uji Overdue, dan Waktu Data Diperbarui.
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
   - Tabel Pengesahan 3 Kolom (*Dibuat / Diuji*, *Diperiksa / Diverifikasi*, *Disetujui*): nama, jabatan, dan tanda tangan dipilih dari menu **Pengesahan & TTD**, atau diisi manual (tanpa tanda tangan). Formulir kosong tidak pernah memuat tanda tangan.

5. **Perekaman Hasil QC Baru**:
   - **Scan stiker** (scanner USB, kamera HP, atau ketik ID) langsung memilih Departemen/Sampel/Parameter.
   - Nama analis (*Analyzed by*) selalu diambil server dari akun yang login.
   - Form input cepat terisi otomatis dari seleksi filter aktif.
   - Prediksi instan Z-score sebelum disimpan.
   - Hasil disimpan langsung ke database server (`POST /api/results`); admin dapat menghapus hasil yang salah dari Log Audit.

6. **Log Audit Data Mentah**:
   - Tabel riwayat run pengujian lengkap dengan filter status dan pencarian analis.
   - Tombol **Unduh CSV** dan **Unduh Form PDF**.

7. **Navigasi, Hak Akses & Notifikasi**:
   - Panel navigasi di kiri (bisa diciutkan; menjadi laci di layar kecil). Menu hanya tampil sesuai hak akses.
   - **Pengguna & Hak Akses** (admin): tambah/ubah/nonaktifkan pengguna, reset password, dan matriks hak akses per peran (`analis`, `viewer`). Administrator QC selalu punya semua hak; "Pengguna & Hak Akses" hanya untuk admin. Hak akses ditegakkan di server.
   - **Notifikasi**: pelanggaran Westgard (reject/warning) dan uji terlambat dipindai setiap ada data baru dan tiap 10 menit; lonceng di bilah atas + halaman Notifikasi, status dibaca per pengguna.
   - **Pengingat jadwal**: 3 hari dan 1 hari sebelum jatuh tempo, sekali per tahap untuk setiap jadwal. Berhenti sendiri bila hasil uji sudah diinput.
   - Klik notifikasi: jadwal/terlambat membuka Input QC untuk pengujian itu (atau bagan bila tidak berhak input); Westgard membuka bagan.
   - **Sinkron otomatis**: browser mengecek versi data tiap 30 detik dan saat jendela aktif kembali; tidak ada tombol sinkron manual.
   - **Ganti Password** sendiri dari panel navigasi.
   - Tema warna: navy `#282F44`, emas `#E6AF2E`, emas muda `#F5D061`, abu terang `#ECECEC` (didefinisikan di `src/index.css` sebagai palet `navy`, `gold`, `cloud`).

8. **Registrasi Sampel QC** (hak akses `samples.manage`):
   - Daftarkan Departemen, Sampel/Control Material, dan Parameter baru beserta 3–10 hasil uji penetapan awal; Mean, SD, dan batas ±1/2/3 SD dihitung otomatis (SD sampel, n − 1).
   - Setiap Departemen/Sampel/Parameter mendapat satu ID tetap (`SQC-00001`, dst.), termasuk data lama. Isi QR/barcode adalah teks ID itu saja. ID disimpan di tabel `qc_codes` dan tidak berubah walau daftar parameter diimpor ulang.
   - Stiker QR: satuan 60 × 30 mm atau lembar A4 (3 × 9).
   - Tombol edit pada Daftar ID QC mengubah nama, frekuensi, satuan, metode, alat, dan data penetapan awal. ID tidak berubah; saat ganti nama, hasil QC dan notifikasi ikut pindah. Setiap perubahan dicatat (pelaku, waktu, sebelum/sesudah) di tabel `qc_item_changes`.
   - Registrasi hanya bisa dihapus selama belum punya hasil QC harian.

9. **Kalender Pengujian**:
   - Jatuh tempo = uji terakhir + interval frekuensi (7/14/30 hari; *When used* 60 hari). Uji terlambat ditampilkan di hari ini; jadwal berikutnya diproyeksikan tiap interval.
   - Parameter baru tanpa hasil harian dihitung dari tanggal penetapan batas awalnya (berlaku juga untuk status OVERDUE dan notifikasi).
   - Unduh PDF dan Excel sesuai bulan dan filter yang tampil (hak akses `reports.export`).

10. **Tampilan HP** (`src/components/mobile/`):
   - Aktif otomatis di layar kecil. Navigasi bawah: Beranda, Kalender, Scan, Notifikasi, Menu.
   - Alur utama: scan QR/barcode → layar pengujian (grafik Levey-Jennings, batas, hasil terakhir) → **Input Hasil QC** → simpan → scan berikutnya.
   - Tombol **Website** membuka format website penuh; tombol **Mode HP** di bilah atas mengembalikannya. Pilihan diingat per perangkat.

11. **Keamanan**:
   - Login diverifikasi di server (`/api/auth/login`), password di-hash scrypt, sesi berupa cookie httpOnly bertanda tangan HMAC (berlaku 12 jam). Tidak ada kredensial bawaan.
   - Mengubah peran, menonaktifkan, atau mereset password langsung mengakhiri sesi pengguna tersebut. Admin tidak dapat menonaktifkan/menurunkan dirinya sendiri, dan minimal satu Administrator QC aktif harus ada.
   - Pembatasan percobaan login gagal (per IP & per akun, 15 menit).

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4
- **Visualisasi & Ikon**: `recharts`, `lucide-react`
- **Generator PDF**: `jspdf`, `jspdf-autotable`
- **Backend Proxy Server**: Express.js (`server.ts`)
- **Desain UI**: tema gelap navy-emas (palet `navy`/`gold`/`cloud` di `src/index.css`), Font `Inter`, `Space Grotesk`, dan `JetBrains Mono`.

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

### Penyimpanan Data

| Komponen | Isi |
|---|---|
| PostgreSQL (`DATABASE_URL`) | Tabel `analysis_items` (daftar parameter), `baseline_results` (data penetapan batas kendali awal → mean/SD/CV dihitung server), `qc_results` (hasil QC harian), `qc_codes` (ID stiker), `signatories` (nama, jabatan, tanda tangan pengesahan), `app_documents` (pengguna, hak akses peran, jurnal notifikasi, status baca notifikasi per pengguna). Skema dibuat otomatis saat start. |
| RustFS / S3 (`S3_*`) | `imports/<jenis>/…csv` — arsip setiap file CSV yang diimpor; `backups/sqc-…json.gz` — cadangan seluruh database (otomatis harian, 30 terakhir disimpan, bisa dibuat/unduh manual di menu Impor & Cadangan Data). |

Google Sheets / Apps Script tidak dipakai lagi. Data dari spreadsheet "SQC 2.0" dimigrasikan pada 2026-12-20 lewat fitur **Impor CSV** (menu Impor & Cadangan Data), yang juga bisa dipakai untuk impor massal berikutnya (`POST /api/admin/import?kind=analysis|baseline|daily&mode=replace|append`, body `text/csv`).

Saat start pertama dengan database kosong, file lama `DATA_DIR/users.json` dan `DATA_DIR/hub-journal.json` (bila ada) diimpor otomatis ke database.

### Variabel Lingkungan

| Variabel | Wajib | Keterangan |
|---|---|---|
| `DATABASE_URL` | Ya | Koneksi PostgreSQL, mis. `postgres://sqc_app:…@sqc-db-p0gskn:5432/sqc`. |
| `S3_ENDPOINT` / `S3_BUCKET` / `S3_ACCESS_KEY` / `S3_SECRET_KEY` | Disarankan | RustFS untuk arsip impor & cadangan (mis. `http://sqc-rustfs:9000`, bucket `sqc`). `S3_REGION` opsional (default `us-east-1`). Tanpa ini cadangan nonaktif. |
| `BACKUP_KEEP` | Tidak | Jumlah cadangan yang disimpan (default 30). |
| `SESSION_SECRET` | Ya (production) | Minimal 32 karakter; kunci tanda tangan cookie sesi. |
| `INITIAL_ADMIN_USERNAME` / `INITIAL_ADMIN_PASSWORD` | Saat pertama kali | Membuat admin pertama jika belum ada pengguna (password ≥ 8 karakter). |
| `DATA_DIR` | Tidak | Folder data lama (hanya dibaca untuk migrasi satu kali pengguna/jurnal). |
| `HUB_KEY` | Tidak | Mengaktifkan connector Command Center di `/hub-api/v1`. Pemindaian notifikasi tetap berjalan tanpa ini. |
| `PUBLIC_URL` | Tidak | URL publik untuk tautan notifikasi (default `https://petro-sqc.vectorsync.web.id`). |
| `APP_TIMEZONE` | Tidak | Zona waktu lab untuk pergantian hari pengingat (default `Asia/Jakarta`). |
| `TRUST_PROXY` | Tidak | Nilai `trust proxy` Express (default `loopback, linklocal, uniquelocal`). |

### Infrastruktur Dokploy (project `sqc`)
- `sqc-web` — aplikasi ini (Dockerfile, auto-deploy dari GitHub).
- `sqc-db` — PostgreSQL 16 (host internal `sqc-db-p0gskn`).
- `sqc-rustfs` — compose RustFS dari [deploy/rustfs-compose.yml](deploy/rustfs-compose.yml); API S3 hanya di jaringan internal `dokploy-network` sebagai `sqc-rustfs:9000`.

### Docker
```bash
docker build -t lab-control-chart .
docker run -p 3000:3000 -e DATABASE_URL=postgres://... \
  -e SESSION_SECRET=... -e INITIAL_ADMIN_USERNAME=... -e INITIAL_ADMIN_PASSWORD=... lab-control-chart
```
