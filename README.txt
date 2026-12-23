# Heliaa Store — Starter Website

Starter frontend responsif untuk toko digital dengan gaya light/minimalis.

## Cara membuka dari HP
1. Ekstrak ZIP.
2. Buka `index.html` menggunakan browser atau unggah file ke layanan hosting statis.
3. Untuk mengubah nomor WhatsApp admin, edit `app.js` dan ganti `ADMIN_WHATSAPP`.

## Yang sudah berfungsi
- Tampilan responsif untuk HP.
- Katalog contoh dan pencarian.
- Filter kategori.
- Keranjang belanja tersimpan di browser.
- Ringkasan pesanan yang dapat dikirim ke WhatsApp admin (setelah nomor diganti).

## Belum siap untuk transaksi nyata
Ini adalah tahap frontend/prototipe. Belum ada:
- Database dan akun pelanggan.
- Login admin yang aman.
- Penyimpanan pesanan lintas perangkat.
- Verifikasi pembayaran.
- QRIS/payment gateway.
- Pengelolaan produk dari dashboard.

Jangan memasukkan data pelanggan atau menerima pembayaran sungguhan sebelum backend, autentikasi, otorisasi admin, validasi harga di server, dan alur pembayaran selesai dibuat dan diuji.

## Catatan produk
Ganti produk contoh dengan produk yang memiliki lisensi atau hak distribusi yang sah. Jangan menjual akun bersama atau akses yang melanggar ketentuan penyedia aplikasi.


SUPABASE CONNECTION
- Includes the Supabase project URL and browser-safe publishable key supplied by the owner.
- Never put a Supabase secret/service_role key in frontend files.
- The home page performs a read-only check against the `products` table.
- If the status says table/policy needs checking, verify that the products table exists and has an appropriate SELECT RLS policy.
- This is not yet a production checkout/payment system. Never trust client-submitted prices or order totals.
