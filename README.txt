VINZTRADE — PROTOTIPE SIMULASI
================================

ISI BUNDLE
- vinztrade.html: website utama pengguna
- vinztrade-business.html: portal perusahaan
- firebase-config.js: konfigurasi bersama
- database.rules.json: contoh aturan awal Realtime Database

PENTING
Ini hanya prototipe paper-trading dengan saldo virtual. Jangan gunakan untuk menerima deposit uang sungguhan, menawarkan saham/crypto nyata, atau menyimpan data sensitif. Frontend GitHub Pages dapat dilihat siapa pun dan kode JavaScript tidak bisa menyimpan rahasia.

PERSIAPAN FIREBASE
1. Buat satu project Firebase.
2. Aktifkan Authentication > Sign-in method > Email/Password.
3. Buat Realtime Database.
4. Tambahkan Web App, salin konfigurasi ke firebase-config.js.
5. Kedua website harus menggunakan konfigurasi project/database yang sama.
6. Terapkan database.rules.json dari Realtime Database > Rules, lalu sesuaikan sebelum dipakai.
7. Deploy file website dan firebase-config.js ke dua repository GitHub Pages terpisah. Ubah nama HTML menjadi index.html di masing-masing repository.

ALUR KODE PERUSAHAAN
- Admin utama perlu membuat undangan kode perusahaan pada node companyInvites/<KODE> melalui Firebase Console.
- Setelah akun perusahaan dibuat, data companyUsers/<UID>/approved perlu diset true setelah admin meninjau pendaftaran.
- Website bisnis hanya mengizinkan pembuatan produk jika approved=true.

BATASAN PROTOTIPE
- Fitur transaksi dan saldo di frontend ini belum aman untuk penggunaan publik: pengguna yang paham JavaScript dapat memodifikasi request browser.
- Rules contoh sengaja tidak membuka izin tulis saldo virtual. Karena itu, deposit yang disetujui dan transaksi aman memerlukan backend tepercaya (misalnya Cloud Functions/Cloud Run) atau server sendiri untuk memvalidasi dan mencatat ledger secara atomik.
- PIN di contoh ini hanya demonstrasi dan bukan sistem keamanan yang layak produksi. Jangan gunakan PIN asli.
- Grafik merupakan grafik garis sederhana dari riwayat harga, bukan data pasar real-time.
- Firebase Storage tidak dipakai; logo memakai teks/nama agar tidak membutuhkan Storage.

Jangan menghapus .read/.write false secara sembarangan untuk “memperbaiki” error. Aturan database yang terlalu terbuka bisa membuat data pengguna dapat dibaca/diubah orang lain.


ATURAN DEMO DI ATAS
Rules demo memberi akses tulis saldo/portofolio milik sendiri agar prototipe bisa dicoba. Ini TIDAK aman untuk uang sungguhan: pemilik akun dapat mengubah saldo dan kepemilikan melalui browser. PIN demo juga tidak dienkripsi dengan metode yang layak produksi. Jangan gunakan untuk layanan publik atau aset bernilai.
Admin utama: ganti semua teks ISI_UID_ADMIN pada firebase-config.js dan database.rules.json dengan UID akun admin yang benar. Admin dapat mengatur companyUsers/<UID>/approved=true di Firebase Console dan meninjau depositRequests.
Untuk menguji signup perusahaan, buat companyInvites/<KODE> bernilai {"used":false} melalui Firebase Console.
