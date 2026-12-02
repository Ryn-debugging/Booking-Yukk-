# 📅 BookingYukk! — Platform Booking Digital untuk UMKM

![Status](https://shields.io)
![Platform](https://shields.io)
![Target](https://shields.io)

**BookingYukk!** adalah platform manajemen reservasi dan *booking* berbasis web yang dirancang khusus untuk membantu pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) di Indonesia mendigitalisasi sistem antrean dan pemesanan jadwal mereka. 

Repositori ini berisi kode sumber untuk halaman **Company Profile** resmi BookingYukk! yang berfungsi sebagai gerbang informasi utama bagi calon mitra UMKM maupun pelanggan.

---

## 🎯 Latar Belakang & Tujuan

Banyak pelaku UMKM jasa (seperti *barbershop*, salon kecantikan, klinik, bengkel, studio foto, hingga penyewaan lapangan olahraga) masih mengandalkan pencatatan manual atau pesan WhatsApp yang menumpuk untuk mengatur jadwal pelanggan. Hal ini sering memicu jadwal bentrok (*double booking*) dan waktu tunggu yang tidak pasti.

**BookingYukk!** hadir untuk memberikan solusi praktis dengan tujuan:
* **Efisiensi Operasional:** Mengotomatiskan pencatatan jadwal tanpa perlu admin yang standby 24 jam.
* **Pengalaman Pelanggan Lebih Baik:** Pelanggan bisa melihat slot waktu yang tersedia secara *real-time* dan memesan kapan saja.
* **Kredibilitas Bisnis:** Memberikan tampilan profil digital yang profesional bagi UMKM.

---

## ✨ Fitur Utama yang Ditampilkan di Website

1. **Hero Section & Value Proposition:** Penjelasan singkat mengenai manfaat utama BookingYukk! beserta tombol ajakan bertindak (*Call-to-Action*) untuk mendaftar.
2. **Katalog Solusi Sektor UMKM:** Gambaran bagaimana platform ini menyesuaikan kebutuhan berbagai jenis usaha (Kecantikan, Kesehatan, Olahraga, Otomotif, dll.).
3. **Simulasi / Alur Kerja Sistem:** Visualisasi langkah demi langkah cara kerja aplikasi dari sisi pemilik usaha dan pelanggan.
4. **Fitur Unggulan Platform:**
   * Manajemen Kalender & Slot Waktu *Real-Time*.
   * Notifikasi Pengingat Otomatis (via WhatsApp/Email).
   * Halaman Profil & Link Booking Khusus UMKM (`bookingyukk.id/nama-usaha`).
   * Laporan Rekapitulasi Pelanggan & Pendapatan.
5. **Paket Harga (Pricing Tier):** Pilihan paket berlangganan yang ramah di kantong UMKM (mulai dari paket Gratis/Starter hingga Pro).
6. **FAQ & Kontak Bantuan:** Informasi pertanyaan umum dan integrasi langsung ke layanan pelanggan.

---

## 🔄 Alur Kerja (*Workflow*) Platform BookingYukk!

Secara keseluruhan, ekosistem **BookingYukk!** menghubungkan dua peran utama (**Mitra UMKM** dan **Pelanggan**) dalam satu alur yang terintegrasi:

### 1. Alur Onboarding Mitra UMKM (Merchant Flow)
```text
[Kunjungi Web Company Profile] 
       │
       ▼
[Daftar Akun & Pilih Kategori Bisnis]
       │
       ▼
[Atur Profil Usaha, Layanan, Harga & Jam Operasional]
       │
       ▼
[Dapatkan Link Booking Khusus (cth: bookingyukk.id/barberjaya)]
       │
       ▼
[Bagikan Link ke Bio Instagram / WhatsApp / Google Maps]
```

### 2. Alur Pemesanan oleh Pelanggan (Customer Booking Flow)
```text
[Pelanggan Klik Link Booking UMKM]
       │
       ▼
[Pilih Jenis Layanan & Staf/Kapster (Opsional)]
       │
       ▼
[Pilih Tanggal & Slot Jam yang Tersedia (Real-Time)]
       │
       ▼
[Isi Data Diri Singkat (Nama & No. WhatsApp)]
       │
       ▼
[Konfirmasi Booking & Dapatkan Tiket/Kode Reservasi]
       │
       ▼
[Terima Pengingat Otomatis H-1 / 1 Jam Sebelum Jadwal]
```

### 3. Alur di Hari Kedatangan (On-Site Execution)
1. **Kedatangan:** Pelanggan datang sesuai jadwal dan menunjukkan kode reservasi (atau menyebutkan nama).
2. **Validasi:** Pemilik UMKM mengubah status pesanan di *dashboard* dari `Confirmed` menjadi `Completed`.
3. **Pencatatan:** Data transaksi otomatis masuk ke laporan harian/bulanan UMKM.

---

## 📂 Struktur Folder Proyek

```text
bookingyukk-company-profile/
│
├── index.html              # Halaman utama website company profile
├── README.md               # Dokumentasi proyek (file ini)
│
├── assets/                 # Aset pendukung website
│   ├── css/                # File stylesheet tambahan (jika terpisah)
│   ├── js/                 # Script interaktif (navigasi, modal, simulasi)
│   └── images/             # Logo, ilustrasi, mockup aplikasi, dan ikon
│
└── pages/                  # (Opsional) Halaman tambahan seperti Syarat & Ketentuan
```

---

## 🚀 Cara Menjalankan Proyek Secara Lokal

Karena website ini dibangun menggunakan teknologi web standar (*static web*), Anda tidak memerlukan instalasi *server* atau *database* yang rumit untuk melihat tampilannya:

1. **Unduh atau Clone Repositori ini:**
   ```bash
   git clone https://github.com
   ```
2. **Masuk ke Direktori Proyek:**
   ```bash
   cd bookingyukk-company-profile
   ```
3. **Buka di Browser:**
   * Klik dua kali pada file `index.html`, atau
   * Klik kanan pada `index.html` lalu pilih **Open with** -> **Google Chrome / Microsoft Edge / Firefox**.
   * *(Disarankan)* Jika menggunakan Visual Studio Code, gunakan ekstensi **Live Server** untuk pengalaman *preview* yang lebih optimal.

---

## 🛠️ Teknologi yang Digunakan

* **HTML5** — Struktur semantik halaman web.
* **CSS3 / Tailwind CSS** — Tata letak responsif (*mobile-first design*) dan *styling* modern.
* **JavaScript (Vanilla JS)** — Interaktivitas menu, animasi gulir (*scroll*), dan simulasi formulir.
* **Font Awesome / Lucide Icons** — Ikon antarmuka pengguna.

---

## 🤝 Kontribusi & Pengembangan Selanjutnya

Proyek *company profile* ini akan terus dikembangkan seiring bertambahnya fitur pada aplikasi inti **BookingYukk!**. Rencana pengembangan ke depan meliputi:
- [ ] Penambahan kalkulator estimasi penghematan waktu untuk UMKM.
- [ ] Integrasi *live chat* bantuan pendaftaran mitra.
- [ ] Halaman studi kasus (*success story*) dari mitra UMKM yang telah bergabung.

---

## 📞 Kontak & Informasi

Ingin bermitra atau memiliki pertanyaan seputar **BookingYukk!**?
* **Website:** [www.bookingyukk.id](https://bookingyukk.id) *(contoh)*
* **Email:** halo@bookingyukk.id
* **WhatsApp Support:** +62 812-XXXX-XXXX

---
*Dibuat dengan ❤️ untuk mendukung digitalisasi UMKM Indonesia.*
