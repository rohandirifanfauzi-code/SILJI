# SILJI MyRingNet

SILJI MyRingNet adalah sistem manajemen ISP berbasis Laravel untuk membantu operasional layanan internet secara terpusat.

## Fitur Utama

- Autentikasi API dengan Laravel Sanctum
- Role-based access: admin, pelanggan, teknisi, manajemen
- Manajemen pelanggan
- Manajemen tagihan
- Manajemen pembayaran
- Sistem keluhan / ticketing
- Dashboard sesuai role
- API versioning dengan prefix `/api/v1`

## Teknologi

- Laravel 13
- PHP 8+
- MySQL
- Laravel Sanctum
- Blade + Tailwind CSS

## Struktur Role

- `admin`: mengelola pelanggan, tagihan, pembayaran, keluhan, teknisi
- `pelanggan`: melihat tagihan, pembayaran, dan membuat keluhan
- `teknisi`: melihat tugas keluhan dan mengunggah hasil pekerjaan
- `manajemen`: melihat ringkasan laporan dan statistik

## Menjalankan Project

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate:fresh --seed
php artisan storage:link
php artisan serve
