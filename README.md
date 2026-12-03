# Internship Journey — PT Megayasa Teknologi Indonesia

Website laporan kegiatan magang industri Zianka & Debby, kelas XI RPL SMKN 20 Jakarta.

## Teknologi
- HTML5
- CSS3
- JavaScript murni (tanpa framework)

## Cara menjalankan
1. Ekstrak file ZIP.
2. Buka folder `Internship-Journey-Megayasa` di Antigravity atau VS Code.
3. Buka `index.html` dengan browser. Disarankan memakai ekstensi Live Server.
4. Pastikan folder `assets` dan `data` tidak dipindahkan dari struktur awal.

## Pembaruan versi ini
- Daily activity diringkas menjadi **20 kartu hari kegiatan**. Setiap tanggal menggabungkan catatan Debby dan Zianka sehingga seluruh catatan pada workbook tetap dipertahankan.
- Pencarian memeriksa nama peserta, uraian kegiatan, deskripsi, hasil, divisi, hari, dan tanggal.
- Filter bulan hanya menampilkan pilihan yang memiliki data, yaitu Oktober 2026. Tidak ada permintaan untuk mengisi daily bulan November.
- Empat foto dari ZIP terbaru digunakan sebagai dokumentasi.
- Warna diperbarui menjadi kombinasi teal, biru laut, sage, dan aksen pasir, dengan mode gelap.
- Ditambahkan monogram MTI sebagai identitas visual pada halaman. Monogram ini merupakan desain tampilan untuk laporan, bukan file logo resmi perusahaan.

## Struktur folder
- `index.html` — struktur halaman.
- `style.css` — desain dan responsive layout.
- `script.js` — pencarian, filter, menu mobile, tema gelap, lightbox, navigasi aktif, tombol kembali ke atas.
- `data/activities.js` — data jurnal dari workbook.
- `assets/` — foto, video, dan monogram MTI.

## Catatan sebelum dikumpulkan
1. Jika sekolah/perusahaan meminta logo resmi asli, ganti `assets/company-logo.svg` dengan file logo resmi yang diberikan perusahaan.
2. Lengkapi nama lengkap peserta dan data pembimbing industri jika memang diminta.
3. Periksa kembali ejaan uraian aktivitas agar sesuai dengan jurnal asli.

## Menambahkan jurnal
Tambahkan objek baru ke array `activities` pada `data/activities.js` dengan properti:
`date`, `day`, `student`, `activity`, `description`, `result`, dan `division`.
Tanggal gunakan format `YYYY-MM-DD`. Nama student harus `Debby` atau `Zianka`.
