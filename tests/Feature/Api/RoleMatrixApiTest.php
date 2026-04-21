<?php

namespace Tests\Feature\Api;

use App\Models\Keluhan;
use App\Models\Pelanggan;
use App\Models\Tagihan;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class RoleMatrixApiTest extends TestCase
{
    use RefreshDatabase;

    private function seedActors(): array
    {
        $admin = User::factory()->create(['role' => User::ROLE_ADMIN]);
        $customer = User::factory()->create(['role' => User::ROLE_PELANGGAN]);
        $teknisi = User::factory()->create(['role' => User::ROLE_TEKNISI]);

        $pelanggan = Pelanggan::query()->create([
            'user_id' => $customer->id,
            'nama' => 'Role Pelanggan',
            'alamat' => 'Jl. Role',
            'no_hp' => '081000000000',
            'paket_layanan' => 'Basic',
            'status' => 'aktif',
        ]);

        $tagihan = Tagihan::query()->create([
            'pelanggan_id' => $pelanggan->id,
            'jumlah' => 200000,
            'jatuh_tempo' => now()->addDays(5)->toDateString(),
            'status' => 'unpaid',
            'periode_tagihan' => now()->startOfMonth()->toDateString(),
        ]);

        $keluhan = Keluhan::query()->create([
            'pelanggan_id' => $pelanggan->id,
            'judul' => 'Role Keluhan',
            'deskripsi' => 'Cek akses',
            'status' => 'open',
        ]);

        return compact('admin', 'customer', 'teknisi', 'pelanggan', 'tagihan', 'keluhan');
    }

    public function test_only_admin_can_access_pelanggan_management_routes(): void
    {
        $actors = $this->seedActors();

        Sanctum::actingAs($actors['customer']);
        $this->getJson('/api/v1/pelanggan')->assertForbidden();

        Sanctum::actingAs($actors['teknisi']);
        $this->getJson('/api/v1/pelanggan')->assertForbidden();

        Sanctum::actingAs($actors['admin']);
        $this->getJson('/api/v1/pelanggan')->assertOk();
    }

    public function test_only_admin_can_create_tagihan(): void
    {
        $actors = $this->seedActors();
        $payload = [
            'id_pelanggan' => $actors['pelanggan']->id,
            'jumlah' => 220000,
            'jatuh_tempo' => now()->addDays(10)->toDateString(),
            'status_tagihan' => 'unpaid',
            'periode_tagihan' => now()->addMonth()->startOfMonth()->toDateString(),
        ];

        Sanctum::actingAs($actors['customer']);
        $this->postJson('/api/v1/tagihan', $payload)->assertForbidden();

        Sanctum::actingAs($actors['teknisi']);
        $this->postJson('/api/v1/tagihan', $payload)->assertForbidden();

        Sanctum::actingAs($actors['admin']);
        $this->postJson('/api/v1/tagihan', $payload)->assertCreated();
    }

    public function test_only_pelanggan_can_create_keluhan(): void
    {
        $actors = $this->seedActors();
        $payload = [
            'judul' => 'Keluhan Role',
            'deskripsi' => 'Hanya pelanggan boleh buat.',
        ];

        Sanctum::actingAs($actors['admin']);
        $this->postJson('/api/v1/keluhan', $payload)->assertForbidden();

        Sanctum::actingAs($actors['teknisi']);
        $this->postJson('/api/v1/keluhan', $payload)->assertForbidden();

        Sanctum::actingAs($actors['customer']);
        $this->postJson('/api/v1/keluhan', $payload)->assertCreated();
    }

    public function test_only_admin_and_teknisi_can_update_keluhan(): void
    {
        $actors = $this->seedActors();

        Sanctum::actingAs($actors['customer']);
        $this->putJson("/api/v1/keluhan/{$actors['keluhan']->id}", [
            'status' => 'proses',
        ])->assertForbidden();

        Sanctum::actingAs($actors['admin']);
        $this->putJson("/api/v1/keluhan/{$actors['keluhan']->id}", [
            'teknisi_id' => $actors['teknisi']->id,
            'status' => 'proses',
        ])->assertOk();

        Sanctum::actingAs($actors['teknisi']);
        $this->putJson("/api/v1/keluhan/{$actors['keluhan']->id}", [
            'status' => 'selesai',
        ])->assertOk();
    }

    public function test_only_admin_and_pelanggan_can_access_tagihan_and_pembayaran_listing(): void
    {
        $actors = $this->seedActors();

        Sanctum::actingAs($actors['teknisi']);
        $this->getJson('/api/v1/tagihan')->assertForbidden();
        $this->getJson('/api/v1/pembayaran')->assertForbidden();

        Sanctum::actingAs($actors['customer']);
        $this->getJson('/api/v1/tagihan')->assertOk();
        $this->getJson('/api/v1/pembayaran')->assertOk();

        Sanctum::actingAs($actors['admin']);
        $this->getJson('/api/v1/tagihan')->assertOk();
        $this->getJson('/api/v1/pembayaran')->assertOk();
    }
}
