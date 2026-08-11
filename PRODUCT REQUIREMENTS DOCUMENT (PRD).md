# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## Aplikasi Absensi Siswa

### 1. Informasi Produk

| Item | Keterangan |
|---|---|
| Nama Produk | Sistem Absensi Siswa |
| Platform | Website |
| Target Pengguna | Siswa dan Admin |
| Teknologi | Next.js + Tailwind CSS |
| Penyimpanan | LocalStorage |
| Versi | MVP |
| Metode Absensi | Manual klik tombol |
| Database | Tidak menggunakan database |
| Backend | Tidak diperlukan untuk MVP |

---

# 2. Latar Belakang

Proses absensi siswa secara manual masih dapat menyebabkan beberapa masalah, seperti pencatatan yang kurang rapi, sulit mengetahui riwayat kehadiran, dan membutuhkan waktu untuk melakukan rekap.

Oleh karena itu, dibuat sebuah aplikasi absensi siswa sederhana berbasis website yang memungkinkan siswa melakukan absensi secara manual dengan memilih status kehadiran.

Data absensi disimpan menggunakan **LocalStorage**, sehingga aplikasi dapat digunakan tanpa database untuk kebutuhan MVP atau prototype.

---

# 3. Permasalahan

Beberapa permasalahan yang ingin diselesaikan:

1. Pencatatan kehadiran siswa masih dilakukan secara manual.
2. Rekap absensi sulit dilakukan jika menggunakan pencatatan kertas.
3. Siswa membutuhkan cara yang lebih sederhana untuk melakukan absensi.
4. Admin membutuhkan informasi mengenai daftar siswa dan riwayat absensi.
5. Data absensi perlu tetap tersimpan meskipun halaman website direfresh.

---

# 4. Solusi

Aplikasi menyediakan sistem absensi sederhana dengan fitur:

- Daftar nama siswa.
- Tombol **Hadir** dan **Tidak Hadir**.
- Tombol **Siswa Absensi** untuk masuk ke halaman absensi.
- Keterangan jika siswa tidak hadir.
- Penyimpanan data menggunakan LocalStorage.
- Dashboard admin.
- Pengelolaan data siswa.
- Rekap absensi.
- Riwayat absensi berdasarkan tanggal.

---

# 5. Tujuan Produk

Tujuan utama aplikasi adalah membuat proses absensi siswa menjadi lebih sederhana dan mudah digunakan.

### Tujuan khusus:

1. Mempermudah siswa melakukan absensi.
2. Mempermudah admin melihat data kehadiran.
3. Mengurangi penggunaan pencatatan absensi manual.
4. Menyediakan rekap kehadiran sederhana.
5. Membuat prototype absensi tanpa membutuhkan database.

---

# 6. Target Pengguna

## A. Siswa

Siswa menggunakan aplikasi untuk melakukan absensi.

Siswa dapat:

- Melihat identitas/nama.
- Melakukan absensi.
- Memilih status **Hadir**.
- Memilih status **Tidak Hadir**.
- Mengisi keterangan jika tidak hadir.
- Melihat status absensi yang sudah dilakukan.

## B. Admin

Admin bertugas mengelola dan memantau data absensi.

Admin dapat:

- Melihat dashboard.
- Melihat daftar siswa.
- Menambahkan siswa.
- Mengubah data siswa.
- Menghapus siswa.
- Melihat rekap absensi.
- Melihat status kehadiran siswa.
- Melihat alasan ketidakhadiran.

---

# 7. Fitur Utama

## 7.1 Halaman Beranda

Halaman pertama aplikasi menampilkan pilihan:

- **Siswa Absensi**
- **Login Admin**

Contoh:

```text
+---------------------------------------+
|          ABSENSI SISWA               |
|                                       |
|     Sistem Absensi Siswa             |
|                                       |
|       [ Siswa Absensi ]              |
|                                       |
|       [ Login Admin ]                |
+---------------------------------------+
```

---

# 8. Fitur Siswa Absensi

Siswa menekan tombol **Siswa Absensi** untuk masuk ke halaman absensi.

### Tampilan:

```text
ABSENSI SISWA

Tanggal: 11 Agustus 2026

Pilih Nama Anda:

[ Andi        ] [ HADIR ] [ TIDAK HADIR ]
[ Budi        ] [ HADIR ] [ TIDAK HADIR ]
[ Citra       ] [ HADIR ] [ TIDAK HADIR ]
[ Dinda       ] [ HADIR ] [ TIDAK HADIR ]
```

Siswa memilih namanya kemudian memilih status kehadiran.

---

# 9. Status Absensi

Sistem menyediakan 2 status utama:

### Hadir

Jika siswa hadir, siswa cukup menekan tombol:

**HADIR**

Sistem menyimpan:

```text
Nama
Tanggal
Waktu
Status: Hadir
```

### Tidak Hadir

Jika siswa tidak hadir, siswa memilih:

**TIDAK HADIR**

Kemudian muncul form keterangan.

Contoh:

```text
Alasan tidak hadir:

[ Sakit ]

[ Simpan Absensi ]
```

Keterangan dapat berupa:

- Sakit
- Izin
- Keperluan keluarga
- Lainnya

---

# 10. Validasi Absensi

Sistem harus mencegah siswa melakukan absensi berulang pada tanggal yang sama.

Contoh:

```text
Andi
Status: HADIR

Absensi hari ini sudah dilakukan.
```

Tombol absensi dapat dinonaktifkan setelah data tersimpan.

---

# 11. LocalStorage

Seluruh data MVP disimpan menggunakan browser **LocalStorage**.

Contoh struktur:

```javascript
students = [
  {
    id: 1,
    name: "Andi",
    class: "XI RPL 1"
  }
]
```

Data absensi:

```javascript
attendance = [
  {
    id: 1,
    studentId: 1,
    studentName: "Andi",
    date: "2026-08-11",
    time: "07:30",
    status: "Hadir",
    note: ""
  }
]
```

Dengan LocalStorage, data tetap tersedia setelah halaman direfresh selama storage browser tidak dihapus.

---

# 12. Dashboard Admin

Admin memiliki dashboard untuk memantau absensi.

Dashboard menampilkan:

```text
DASHBOARD ADMIN

Total Siswa       : 30
Hadir             : 25
Tidak Hadir       : 5
Belum Absensi     : 0

--------------------------------

Rekap Hari Ini

Andi       HADIR
Budi       HADIR
Citra      SAKIT
Dinda      HADIR
Eka        IZIN
```

---

# 13. Manajemen Siswa

Admin dapat mengelola daftar siswa.

### Tambah Siswa

Form:

```text
Nama Siswa
[________________]

Kelas
[________________]

[ Tambah Siswa ]
```

### Edit Siswa

Admin dapat mengubah:

- Nama siswa
- Kelas

### Hapus Siswa

Admin dapat menghapus siswa dari daftar.

Sebelum menghapus, sistem menampilkan konfirmasi:

```text
Apakah Anda yakin ingin menghapus siswa ini?

[ Batal ] [ Hapus ]
```

---

# 14. Rekap Absensi

Admin dapat melihat riwayat absensi.

Contoh:

| No | Nama | Tanggal | Waktu | Status | Keterangan |
|---|---|---|---|---|---|
| 1 | Andi | 11/08/2026 | 07:15 | Hadir | - |
| 2 | Budi | 11/08/2026 | 07:17 | Hadir | - |
| 3 | Citra | 11/08/2026 | 07:20 | Tidak Hadir | Sakit |
| 4 | Dinda | 11/08/2026 | 07:21 | Hadir | - |

---

# 15. User Flow

## Flow Siswa

```text
Beranda
   |
   v
Siswa Absensi
   |
   v
Pilih Nama
   |
   +------------------+
   |                  |
   v                  v
 HADIR            TIDAK HADIR
   |                  |
   |                  v
   |             Isi Keterangan
   |                  |
   +--------+---------+
            |
            v
      Simpan Absensi
            |
            v
    Absensi Berhasil
```

## Flow Admin

```text
Beranda
   |
   v
Login Admin
   |
   v
Dashboard
   |
   +------------------+
   |        |         |
   v        v         v
Siswa    Absensi    Rekap
   |
   v
Tambah/Edit/Hapus
```

---

# 16. Kebutuhan Fungsional

| ID | Fitur | Prioritas |
|---|---|---|
| FR-01 | Menampilkan halaman utama | High |
| FR-02 | Tombol Siswa Absensi | High |
| FR-03 | Menampilkan daftar siswa | High |
| FR-04 | Tombol Hadir | High |
| FR-05 | Tombol Tidak Hadir | High |
| FR-06 | Input keterangan | High |
| FR-07 | Menyimpan absensi ke LocalStorage | High |
| FR-08 | Mencegah absensi ganda | High |
| FR-09 | Login admin sederhana | High |
| FR-10 | Dashboard admin | High |
| FR-11 | CRUD data siswa | Medium |
| FR-12 | Melihat rekap absensi | High |
| FR-13 | Melihat riwayat absensi | Medium |
| FR-14 | Menghapus data absensi | Low |

---

# 17. Kebutuhan Non-Fungsional

### Performance

Website harus dapat berjalan dengan cepat pada perangkat komputer maupun smartphone.

### Usability

Interface harus sederhana sehingga siswa dapat melakukan absensi hanya dengan beberapa klik.

### Responsive

Website harus dapat digunakan pada:

- Desktop
- Laptop
- Tablet
- Smartphone

### Storage

Data disimpan menggunakan LocalStorage.

### Security

Untuk MVP, login admin menggunakan autentikasi sederhana karena aplikasi belum menggunakan backend/database.

---

# 18. Teknologi

### Frontend

- Next.js
- React
- Tailwind CSS

### Language

- JavaScript atau TypeScript

### Storage

- Browser LocalStorage

### Deployment

Dapat dideploy ke platform seperti Vercel jika diperlukan.

---

# 19. Struktur Halaman

```text
/
├── Beranda
│
├── /absensi
│   └── Halaman Absensi Siswa
│
├── /admin
│   ├── Login
│   ├── Dashboard
│   ├── Siswa
│   └── Rekap Absensi
│
└── LocalStorage
    ├── students
    ├── attendance
    └── admin
```

---

# 20. MVP Scope

### Termasuk MVP

- Beranda
- Absensi siswa
- Daftar siswa
- Tombol Hadir
- Tombol Tidak Hadir
- Keterangan ketidakhadiran
- LocalStorage
- Login admin sederhana
- Dashboard admin
- CRUD siswa
- Rekap absensi

### Tidak termasuk MVP

- Database MySQL
- Backend API
- QR Code
- GPS
- Face Recognition
- Notifikasi WhatsApp
- Email
- Export Excel/PDF
- Absensi otomatis
- Integrasi sistem sekolah

---

# 21. Acceptance Criteria

### Absensi Siswa

- Siswa dapat membuka halaman absensi.
- Daftar siswa ditampilkan.
- Siswa dapat memilih status Hadir.
- Siswa dapat memilih status Tidak Hadir.
- Siswa wajib mengisi keterangan jika tidak hadir.
- Data tersimpan di LocalStorage.
- Siswa tidak dapat melakukan absensi dua kali pada tanggal yang sama.

### Admin

- Admin dapat login.
- Admin dapat melihat jumlah siswa.
- Admin dapat melihat jumlah Hadir.
- Admin dapat melihat jumlah Tidak Hadir.
- Admin dapat menambah siswa.
- Admin dapat mengedit siswa.
- Admin dapat menghapus siswa.
- Admin dapat melihat riwayat absensi.

---

# 22. Kesimpulan

Sistem Absensi Siswa merupakan aplikasi website sederhana yang dibuat untuk mempermudah proses pencatatan kehadiran siswa.

Siswa dapat melakukan absensi secara manual dengan menekan tombol **Hadir** atau **Tidak Hadir**, sedangkan admin dapat mengelola data siswa dan melihat rekap absensi.

Untuk tahap MVP, aplikasi menggunakan **Next.js, Tailwind CSS, dan LocalStorage** sehingga tidak membutuhkan database maupun backend.