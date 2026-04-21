<?php

namespace Tests\Feature\Api;

use App\Models\Pelanggan;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class PelangganCrudTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_create_update_and_delete_pelanggan(): void
    {
        $admin = User::factory()->create([
            'role' => User::ROLE_ADMIN,
        ]);

        Sanctum::actingAs($admin);

        $createResponse = $this->postJson('/api/v1/pelanggan', [
            'name' => 'Pelanggan Baru',
            'email' => 'pelanggan.baru@example.com',
            'password' => 'password123',
            'nama' => 'Pelanggan Baru',
            'alamat' => 'Jl. Baru No. 1',
            'no_hp' => '081111111111',
            'paket_layanan' => 'Premium',
            'status' => 'aktif',
        ]);

        $createResponse
            ->assertCreated()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.nama', 'Pelanggan Baru');

        $pelangganId = $createResponse->json('data.id');

        $this->assertDatabaseHas('users', [
            'email' => 'pelanggan.baru@example.com',
            'role' => User::ROLE_PELANGGAN,
        ]);

        $this->putJson("/api/v1/pelanggan/{$pelangganId}", [
            'nama' => 'Pelanggan Update',
            'paket_layanan' => 'Basic',
            'status' => 'nonaktif',
        ])->assertOk()
            ->assertJsonPath('data.nama', 'Pelanggan Update')
            ->assertJsonPath('data.status', 'nonaktif');

        $this->assertDatabaseHas('pelanggan', [
            'id' => $pelangganId,
            'nama' => 'Pelanggan Update',
            'paket_layanan' => 'Basic',
            'status' => 'nonaktif',
        ]);

        $this->deleteJson("/api/v1/pelanggan/{$pelangganId}")
            ->assertOk()
            ->assertJsonPath('success', true);

        $this->assertDatabaseMissing('pelanggan', [
            'id' => $pelangganId,
        ]);
    }

    public function test_admin_can_list_pelanggan(): void
    {
        $admin = User::factory()->create([
            'role' => User::ROLE_ADMIN,
        ]);

        $customer = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);

        Pelanggan::query()->create([
            'user_id' => $customer->id,
            'nama' => 'Daftar Pelanggan',
            'alamat' => 'Jl. List No. 2',
            'no_hp' => '082222222222',
            'paket_layanan' => 'Premium',
            'status' => 'aktif',
        ]);

        Sanctum::actingAs($admin);

        $this->getJson('/api/v1/pelanggan')
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonFragment([
                'nama' => 'Daftar Pelanggan',
            ]);
    }
}
