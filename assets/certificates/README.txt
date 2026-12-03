Simpan file sertifikat JPG, PNG, atau PDF di folder ini.
Lalu edit ../certificates/certificates.json dengan format:
[
  {
    "title": "Nama Sertifikat",
    "issuer": "Penerbit",
    "date": "2026",
    "file": "nama-file-sertifikat.pdf",
    "type": "pdf"
  }
]
Untuk gambar, gunakan "type": "image".
