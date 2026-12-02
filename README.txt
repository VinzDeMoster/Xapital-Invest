VINZTRADE — PAKET PERBAIKAN MENYELURUH

ISI PAKET
- index.html: website pengguna (login/daftar, Beranda, Saham, Crypto, Portofolio, chart, transaksi simulasi, permintaan saldo virtual).
- business/index.html: website perusahaan (login/daftar, kode perusahaan, profil, produk, harga/supply, berita, panel admin saldo virtual).
- firebase-config.js: konfigurasi Firebase yang sama untuk kedua website.
- database.rules.json: contoh Realtime Database Rules untuk struktur data ini.

CARA PASANG DI GITHUB PAGES
1. Website pertama: unggah index.html dan firebase-config.js ke repository pertama.
2. Website kedua: unggah business/index.html sebagai index.html pada repository kedua, dan salin firebase-config.js ke root repository kedua.
3. Firebase Console > Realtime Database > Rules: salin isi database.rules.json, ganti setiap teks ISI_UID_ADMIN dengan UID akun admin utama, lalu Publish.
4. Buka Firebase Authentication dan aktifkan Email/Password.
5. Pastikan kedua website memakai project Firebase dan databaseURL yang sama.

ADMIN UTAMA
- Buat akun admin melalui website pengguna atau Firebase Authentication.
- Salin UID akun tersebut dari Firebase Console > Authentication > Users.
- Ganti ISI_UID_ADMIN di firebase-config.js dan di database.rules.json dengan UID tersebut.
- Untuk login ke website perusahaan sebagai admin, akun admin harus punya data companyUsers/{UID}; panel admin lebih cocok dibuat sebagai akun perusahaan khusus. Jangan bagikan UID admin dan jangan gunakan akun admin untuk umum.

PENTING
Ini aplikasi demo/paper-trading. Saldo, chart, harga, order, dan deposit sepenuhnya simulasi. Tidak ada uang atau aset sungguhan. Kode PIN di-hash di browser, tetapi ini bukan pengganti autentikasi server. Karena operasi trading masih dilakukan dari browser, jangan gunakan untuk menyimpan uang, menerima pembayaran, atau transaksi keuangan nyata. Untuk aplikasi publik sungguhan dibutuhkan backend tepercaya (misalnya Cloud Functions) dan pengujian keamanan profesional.
