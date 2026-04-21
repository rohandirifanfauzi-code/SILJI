<?php

namespace Database\Seeders;

use App\Models\Keluhan;
use App\Models\Pelanggan;
use App\Models\Pembayaran;
use App\Models\Tagihan;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class RoleBasedTestSeeder extends Seeder
{
    public function run(): void
    {
        User::query()->create([
            'name' => 'Admin SILJI',
            'email' => 'admin@silji.test',
            'password' => Hash::make('password'),
            'role' => User::ROLE_ADMIN,
        ]);

        $customerUser = User::query()->create([
            'name' => 'Budi Pelanggan',
            'email' => 'pelanggan@silji.test',
            'password' => Hash::make('password'),
            'role' => User::ROLE_PELANGGAN,
        ]);

        $technicianUser = User::query()->create([
            'name' => 'Tono Teknisi',
            'email' => 'teknisi@silji.test',
            'password' => Hash::make('password'),
            'role' => User::ROLE_TEKNISI,
        ]);

        User::query()->create([
            'name' => 'Maya Manajemen',
            'email' => 'manajemen@silji.test',
            'password' => Hash::make('password'),
            'role' => User::ROLE_MANAJEMEN,
        ]);

        $pelanggan = Pelanggan::query()->create([
            'user_id' => $customerUser->id,
            'nama' => 'Budi Pelanggan',
            'alamat' => 'Jl. MyRingNet No. 10',
            'no_hp' => '08123456789',
            'paket_layanan' => 'Premium',
            'status' => 'aktif',
        ]);

        $tagihan = Tagihan::query()->create([
            'pelanggan_id' => $pelanggan->id,
            'jumlah' => 300000,
            'jatuh_tempo' => now()->addDays(10)->toDateString(),
            'status' => 'unpaid',
            'periode_tagihan' => now()->startOfMonth()->toDateString(),
        ]);

        Pembayaran::query()->create([
            'tagihan_id' => $tagihan->id,
            'metode' => 'transfer',
            'tanggal_bayar' => now()->toDateString(),
            'bukti_bayar' => null,
            'status_konfirmasi' => 'pending',
        ]);

        Keluhan::query()->create([
            'pelanggan_id' => $pelanggan->id,
            'teknisi_id' => $technicianUser->id,
            'judul' => 'Internet tidak stabil',
            'deskripsi' => 'Koneksi sering putus sejak pagi.',
            'status' => 'proses',
            'catatan_penyelesaian' => null,
            'hasil_pekerjaan' => null,
        ]);
    }
}
