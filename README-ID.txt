ARES OF NIGHTMARE — VERSI UPGRADE
=================================

FILE UTAMA
- index.html       Struktur halaman
- style.css        Tampilan dan animasi pixel kingdom
- script.js        Pergantian suasana, musik, suara koin, dan form kontak
- qris.png         QRIS donasi yang sudah ada
- music/           Dua file MP3 yang sudah ada
- assets/          Foto profil, CV, dan sertifikat

FITUR YANG SUDAH DITAMBAHKAN
- Bahasa Indonesia pada bagian Tentang Saya.
- Pixel Kingdom berganti Pagi -> Sore -> Malam setiap 5 menit.
- Countdown pergantian suasana.
- Pemilih lagu MP3 terpisah untuk Pagi, Sore, dan Malam.
- Tombol untuk mengaktifkan musik suasana.
- Efek suara retro untuk interaksi tombol, menu, dan popup.
- Mini-player piringan hitam mengambang dengan Previous, Play/Pause, dan Next.
- Warna aksen sumber musik YouTube (merah) dan Spotify (hijau).
- Background Pixel Kingdom pagi, sore, dan malam dengan animasi awan, matahari/bulan, burung, naga, air, NPC, kucing, dan anjing.
- Bagian INTERESTING: IT & Programming, Basketball, Calisthenics, dan Game (Argus Collector).
- Bagian sertifikat yang membaca daftar dari assets/certificates/certificates.json.
- Bagian CV yang otomatis mengaktifkan tombol jika assets/cv.pdf tersedia.
- Form masukan yang membuka aplikasi email pengunjung (mailto).
- Workflow GitHub Pages di .github/workflows/static.yml.

MENAMBAHKAN ASET KAMU
1. Foto wajah: simpan sebagai assets/profile.jpg.
2. CV: simpan sebagai assets/cv.pdf.
3. Sertifikat: simpan file di assets/certificates/ dan tambahkan data ke
   assets/certificates/certificates.json. Contoh format ada di README folder sertifikat.
4. Lagu: dua MP3 saat ini song1.mp3 dan song2.mp3. Untuk tiap suasana, pilih lagu
   melalui dropdown pada website. Jika kamu punya lagu ketiga, tambahkan ke folder music
   lalu tambahkan pilihan path-nya di tiga dropdown pada index.html.
5. Ilustrasi skin resmi/khusus: kartu karakter sekarang memakai simbol pixel sementara.
   Gambar pilihanmu belum disertakan dalam ZIP, jadi belum dipasang.

CATATAN PENTING
- Browser biasanya memblokir autoplay suara sebelum pengunjung berinteraksi. Karena itu,
  pengunjung perlu menekan tombol AKTIFKAN MUSIK SUASANA terlebih dahulu.
- Form kontak menggunakan mailto. Form akan membuka aplikasi email pengunjung dengan
  isi pesan yang sudah terisi; pengunjung tetap perlu menekan tombol Send di aplikasi email.
  Untuk penyimpanan pesan langsung di website diperlukan layanan form/backend eksternal.
- Website statis GitHub Pages tidak menyediakan upload CV/sertifikat langsung oleh pemilik
  melalui halaman publik. Untuk memperbarui file, tambahkan file ke folder project lalu push
  perubahan ke repository.

CARA PUBLISH DI GITHUB PAGES
1. Ekstrak ZIP ini.
2. Upload seluruh ISI folder project ke repository GitHub ARES-OF-NIGHTMARE pada branch main
   (jangan upload folder induk yang membungkus semua file).
3. Buka Settings -> Pages.
4. Pada Build and deployment, pilih Source: GitHub Actions.
5. Buka tab Actions. Workflow "Deploy ARES OF NIGHTMARE to GitHub Pages" akan berjalan
   setelah perubahan di-push ke branch main.
6. Jika workflow sukses, buka URL Pages yang muncul di Settings -> Pages.

Pastikan repository tetap Public jika ingin website bisa diakses publik tanpa login.


ASET YANG SUDAH DITAMBAHKAN
- assets/profile.jpeg: foto profil
- assets/cv.pdf: CV PDF (preview dan download)
- assets/characters/argus-collector.jpeg
- assets/characters/arlott-starlight.jpeg
- assets/characters/roger-prime.jpeg
- music/evening.mp3: lagu tambahan untuk suasana sore

CATATAN PRIVASI CV
CV yang diunggah berisi nomor telepon dan alamat tempat tinggal. Karena website GitHub Pages bersifat publik, pertimbangkan untuk menyamarkan alamat rumah dan nomor pribadi sebelum membagikan website ke publik.
