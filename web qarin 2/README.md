# GlowUp Beauty

GlowUp Beauty adalah website simulasi toko makeup online yang dibuat dengan HTML, CSS, dan JavaScript vanilla. Website ini dirancang agar tampil modern, elegan, responsif, dan tetap mudah dipahami oleh pemula.

## Fitur Utama

- Multi-page website.
- Daftar produk makeup.
- Search dan filter produk.
- Sort produk berdasarkan harga dan nama.
- Keranjang belanja.
- Checkout.
- QRIS dummy.
- Struk transaksi.
- Print dan download struk PDF.
- Review pelanggan.
- Upload foto review dengan preview lokal.
- Responsive design untuk desktop, tablet, dan mobile.

## Struktur Folder

```text
/index.html
/about.html
/products.html
/reviews.html
/checkout.html

/css/
  style.css

/js/
  main.js
  products.js
  cart.js
  reviews.js
  checkout.js

/assets/
  images/
```

## Fungsi Setiap File

- `index.html`: halaman utama atau beranda.
- `about.html`: halaman penjelasan toko dan brand.
- `products.html`: halaman daftar produk makeup.
- `reviews.html`: halaman testimoni dan form review.
- `checkout.html`: halaman pembayaran, QRIS, dan struk.
- `css/style.css`: semua style website.
- `js/main.js`: navbar, hamburger menu, active link, dan cart sidebar.
- `js/products.js`: data produk, search, filter, sort, dan render kartu produk.
- `js/cart.js`: fitur keranjang, quantity, total, dan localStorage.
- `js/reviews.js`: menampilkan review, menambah review, dan menyimpan review.
- `js/checkout.js`: ringkasan pesanan, pembayaran, QRIS, dan struk.

## Alur Penggunaan Website

1. Buka `index.html`.
2. Klik tombol `Belanja Sekarang` atau buka halaman Produk.
3. Cari produk, filter kategori, atau urutkan produk.
4. Klik tombol `Tambah` untuk memasukkan produk ke keranjang.
5. Buka cart sidebar dari icon tas belanja.
6. Ubah quantity atau hapus produk jika perlu.
7. Klik `Lanjut Pembayaran`.
8. Isi data pembeli.
9. Pilih metode pembayaran: COD, Transfer Bank, atau QRIS.
10. Konfirmasi pesanan.
11. Cetak atau download struk transaksi.

## Penjelasan localStorage

Website ini memakai `localStorage` untuk menyimpan data di browser.

- `glowupCart` menyimpan data keranjang.
- `glowupReviews` menyimpan review tambahan dari user.

Karena project ini frontend-only, data belum tersimpan ke database. Data hanya tersimpan di browser yang digunakan.

## Batasan Project

- Belum menggunakan backend.
- Belum menggunakan database.
- QRIS masih dummy.
- Pembayaran belum real.
- Data produk masih statis dari JavaScript.
- Gambar produk memakai URL online.

## Cara Menjalankan

Buka file `index.html` langsung di browser.

Tidak perlu install apa pun. Tidak perlu npm. Tidak perlu server.

## Bagian Kode yang Bisa Dijelaskan

- `products.js` menjelaskan bagaimana produk disimpan dalam array lalu ditampilkan ke halaman.
- `cart.js` menjelaskan cara menambah produk, mengubah quantity, menghitung total, dan menyimpan cart ke localStorage.
- `checkout.js` menjelaskan alur pembayaran, QRIS dummy, dan pembuatan struk.
- `reviews.js` menjelaskan cara menambah testimoni dan menyimpannya ke localStorage.
- `main.js` menjelaskan navbar, hamburger menu, active link, dan cart sidebar.

## Kesimpulan

Website ini dibuat sebagai simulasi toko makeup online berbasis HTML, CSS, dan JavaScript. Struktur dibuat multi-page agar lebih rapi, mudah dipelajari, dan mudah dipresentasikan.
