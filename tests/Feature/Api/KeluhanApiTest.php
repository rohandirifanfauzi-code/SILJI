<?php

namespace Tests\Feature\Api;

use App\Models\Keluhan;
use App\Models\Pelanggan;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class KeluhanApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_pelanggan_can_create_keluhan(): void
    {
        $customer = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);

        $pelanggan = Pelanggan::query()->create([
            'user_id' => $customer->id,
            'nama' => 'Pelanggan Keluhan',
            'alamat' => 'Jl. Keluhan',
            'no_hp' => '089999999999',
            'paket_layanan' => 'Premium',
            'status' => 'aktif',
        ]);

        Sanctum::actingAs($customer);

        $this->postJson('/api/v1/keluhan', [
            'judul' => 'Internet putus',
            'deskripsi' => 'Sejak pagi koneksi terputus total.',
        ])->assertCreated()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.status', 'open');

        $this->assertDatabaseHas('keluhan', [
            'pelanggan_id' => $pelanggan->id,
            'judul' => 'Internet putus',
            'status' => 'open',
        ]);
    }

    public function test_admin_can_assign_teknisi_and_teknisi_can_update_status(): void
    {
        $admin = User::factory()->create([
            'role' => User::ROLE_ADMIN,
        ]);

        $customer = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);

        $teknisi = User::factory()->create([
            'role' => User::ROLE_TEKNISI,
        ]);

        $pelanggan = Pelanggan::query()->create([
            'user_id' => $customer->id,
            'nama' => 'Customer Task',
            'alamat' => 'Jl. Teknisi',
            'no_hp' => '081212121212',
            'paket_layanan' => 'Basic',
            'status' => 'aktif',
        ]);

        $keluhan = Keluhan::query()->create([
            'pelanggan_id' => $pelanggan->id,
            'judul' => 'Gangguan Fiber',
            'deskripsi' => 'Lampu LOS merah.',
            'status' => 'open',
        ]);

        Sanctum::actingAs($admin);

        $this->putJson("/api/v1/keluhan/{$keluhan->id}", [
            'teknisi_id' => $teknisi->id,
            'status' => 'proses',
        ])->assertOk()
            ->assertJsonPath('data.status', 'proses')
            ->assertJsonPath('data.teknisi.id', $teknisi->id);

        Sanctum::actingAs($teknisi);

        $this->putJson("/api/v1/keluhan/{$keluhan->id}", [
            'status' => 'selesai',
        ])->assertOk()
            ->assertJsonPath('data.status', 'selesai');

        $this->assertDatabaseHas('keluhan', [
            'id' => $keluhan->id,
            'teknisi_id' => $teknisi->id,
            'status' => 'selesai',
        ]);
    }
}
