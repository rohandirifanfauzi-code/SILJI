<?php

namespace Tests\Feature\Api;

use App\Models\Pelanggan;
use App\Models\Tagihan;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ValidationApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_register_requires_valid_payload(): void
    {
        $this->postJson('/api/v1/register', [
            'name' => '',
            'email' => 'not-an-email',
            'password' => '123',
            'password_confirmation' => '456',
        ])->assertStatus(422)
            ->assertJsonPath('success', false)
            ->assertJsonPath('message', 'Validation error.');
    }

    public function test_admin_cannot_create_pelanggan_with_invalid_payload(): void
    {
        $admin = User::factory()->create([
            'role' => User::ROLE_ADMIN,
        ]);

        Sanctum::actingAs($admin);

        $this->postJson('/api/v1/pelanggan', [
            'name' => 'A',
            'email' => 'invalid',
            'password' => '123',
            'nama' => '',
            'alamat' => '',
            'no_hp' => '',
            'paket_layanan' => '',
            'status' => 'salah',
        ])->assertStatus(422)
            ->assertJsonPath('success', false);
    }

    public function test_admin_cannot_create_tagihan_with_invalid_payload(): void
    {
        $admin = User::factory()->create([
            'role' => User::ROLE_ADMIN,
        ]);

        Sanctum::actingAs($admin);

        $this->postJson('/api/v1/tagihan', [
            'id_pelanggan' => 999999,
            'jumlah' => -100,
            'jatuh_tempo' => 'invalid-date',
            'status_tagihan' => 'wrong',
        ])->assertStatus(422)
            ->assertJsonPath('success', false);
    }

    public function test_pembayaran_requires_existing_tagihan_and_valid_status(): void
    {
        $customer = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);

        Sanctum::actingAs($customer);

        $this->postJson('/api/v1/pembayaran', [
            'tagihan_id' => 999999,
            'metode' => '',
            'tanggal_bayar' => 'invalid-date',
            'status_konfirmasi' => 'bad-status',
        ])->assertStatus(422)
            ->assertJsonPath('success', false);
    }

    public function test_keluhan_requires_title_and_description(): void
    {
        $customer = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);

        Pelanggan::query()->create([
            'user_id' => $customer->id,
            'nama' => 'Pelanggan Validasi',
            'alamat' => 'Jl. Validasi',
            'no_hp' => '081234123412',
            'paket_layanan' => 'Basic',
            'status' => 'aktif',
        ]);

        Sanctum::actingAs($customer);

        $this->postJson('/api/v1/keluhan', [
            'judul' => '',
            'deskripsi' => '',
        ])->assertStatus(422)
            ->assertJsonPath('success', false);
    }

    public function test_keluhan_update_requires_valid_teknisi_and_status(): void
    {
        $admin = User::factory()->create([
            'role' => User::ROLE_ADMIN,
        ]);
        $customer = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);

        $pelanggan = Pelanggan::query()->create([
            'user_id' => $customer->id,
            'nama' => 'Pelanggan Update',
            'alamat' => 'Jl. Update',
            'no_hp' => '081555555555',
            'paket_layanan' => 'Premium',
            'status' => 'aktif',
        ]);

        $keluhan = \App\Models\Keluhan::query()->create([
            'pelanggan_id' => $pelanggan->id,
            'judul' => 'Gangguan',
            'deskripsi' => 'Gangguan koneksi',
            'status' => 'open',
        ]);

        Sanctum::actingAs($admin);

        $this->putJson("/api/v1/keluhan/{$keluhan->id}", [
            'teknisi_id' => 999999,
            'status' => 'invalid',
        ])->assertStatus(422)
            ->assertJsonPath('success', false);
    }
}
