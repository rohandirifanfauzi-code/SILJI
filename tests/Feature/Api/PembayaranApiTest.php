<?php

namespace Tests\Feature\Api;

use App\Models\Pelanggan;
use App\Models\Tagihan;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class PembayaranApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_confirmed_pembayaran_marks_tagihan_as_paid(): void
    {
        $admin = User::factory()->create([
            'role' => User::ROLE_ADMIN,
        ]);

        $customer = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);

        $pelanggan = Pelanggan::query()->create([
            'user_id' => $customer->id,
            'nama' => 'Pelanggan Bayar',
            'alamat' => 'Jl. Bayar No. 1',
            'no_hp' => '086666666666',
            'paket_layanan' => 'Premium',
            'status' => 'aktif',
        ]);

        $tagihan = Tagihan::query()->create([
            'pelanggan_id' => $pelanggan->id,
            'jumlah' => 300000,
            'jatuh_tempo' => now()->addDays(7)->toDateString(),
            'status' => 'unpaid',
            'periode_tagihan' => now()->startOfMonth()->toDateString(),
        ]);

        Sanctum::actingAs($admin);

        $this->postJson('/api/v1/pembayaran', [
            'tagihan_id' => $tagihan->id,
            'metode' => 'transfer',
            'tanggal_bayar' => now()->toDateString(),
            'status_konfirmasi' => 'confirmed',
        ])->assertCreated()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.status_konfirmasi', 'confirmed');

        $this->assertDatabaseHas('pembayaran', [
            'tagihan_id' => $tagihan->id,
            'status_konfirmasi' => 'confirmed',
        ]);

        $this->assertDatabaseHas('tagihan', [
            'id' => $tagihan->id,
            'status' => 'paid',
        ]);
    }

    public function test_pelanggan_cannot_pay_other_customer_tagihan(): void
    {
        $customerA = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);
        $customerB = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);

        Pelanggan::query()->create([
            'user_id' => $customerA->id,
            'nama' => 'Pemilik A',
            'alamat' => 'Jl. A',
            'no_hp' => '087777777777',
            'paket_layanan' => 'Basic',
            'status' => 'aktif',
        ]);

        $pelangganB = Pelanggan::query()->create([
            'user_id' => $customerB->id,
            'nama' => 'Pemilik B',
            'alamat' => 'Jl. B',
            'no_hp' => '088888888888',
            'paket_layanan' => 'Premium',
            'status' => 'aktif',
        ]);

        $tagihanB = Tagihan::query()->create([
            'pelanggan_id' => $pelangganB->id,
            'jumlah' => 310000,
            'jatuh_tempo' => now()->addDays(10)->toDateString(),
            'status' => 'unpaid',
            'periode_tagihan' => now()->startOfMonth()->toDateString(),
        ]);

        Sanctum::actingAs($customerA);

        $this->postJson('/api/v1/pembayaran', [
            'tagihan_id' => $tagihanB->id,
            'metode' => 'transfer',
            'tanggal_bayar' => now()->toDateString(),
        ])->assertForbidden();
    }
}
