<?php

namespace Tests\Feature\Api;

use App\Models\Pelanggan;
use App\Models\Tagihan;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class TagihanApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_create_and_update_tagihan(): void
    {
        $admin = User::factory()->create([
            'role' => User::ROLE_ADMIN,
        ]);

        $customer = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);

        $pelanggan = Pelanggan::query()->create([
            'user_id' => $customer->id,
            'nama' => 'Pelanggan Tagihan',
            'alamat' => 'Jl. Tagihan No. 3',
            'no_hp' => '083333333333',
            'paket_layanan' => 'Premium',
            'status' => 'aktif',
        ]);

        Sanctum::actingAs($admin);

        $createResponse = $this->postJson('/api/v1/tagihan', [
            'id_pelanggan' => $pelanggan->id,
            'jumlah' => 250000,
            'jatuh_tempo' => now()->addDays(7)->toDateString(),
            'status_tagihan' => 'unpaid',
        ]);

        $createResponse
            ->assertCreated()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.status', 'unpaid');

        $tagihanId = $createResponse->json('data.id');

        $this->putJson("/api/v1/tagihan/{$tagihanId}", [
            'status_tagihan' => 'paid',
            'jumlah' => 275000,
        ])->assertOk()
            ->assertJsonPath('data.status', 'paid')
            ->assertJsonPath('data.jumlah', 275000);

        $this->assertDatabaseHas('tagihan', [
            'id' => $tagihanId,
            'status' => 'paid',
        ]);
    }

    public function test_pelanggan_can_only_see_their_own_tagihan(): void
    {
        $customerA = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);
        $customerB = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);

        $pelangganA = Pelanggan::query()->create([
            'user_id' => $customerA->id,
            'nama' => 'Pelanggan A',
            'alamat' => 'Jl. A',
            'no_hp' => '084444444444',
            'paket_layanan' => 'Basic',
            'status' => 'aktif',
        ]);

        $pelangganB = Pelanggan::query()->create([
            'user_id' => $customerB->id,
            'nama' => 'Pelanggan B',
            'alamat' => 'Jl. B',
            'no_hp' => '085555555555',
            'paket_layanan' => 'Premium',
            'status' => 'aktif',
        ]);

        Tagihan::query()->create([
            'pelanggan_id' => $pelangganA->id,
            'jumlah' => 150000,
            'jatuh_tempo' => now()->addDays(5)->toDateString(),
            'status' => 'unpaid',
            'periode_tagihan' => now()->startOfMonth()->toDateString(),
        ]);

        Tagihan::query()->create([
            'pelanggan_id' => $pelangganB->id,
            'jumlah' => 350000,
            'jatuh_tempo' => now()->addDays(5)->toDateString(),
            'status' => 'unpaid',
            'periode_tagihan' => now()->subMonth()->startOfMonth()->toDateString(),
        ]);

        Sanctum::actingAs($customerA);

        $response = $this->getJson('/api/v1/tagihan')
            ->assertOk()
            ->assertJsonPath('success', true);

        $items = $response->json('data.data') ?? $response->json('data');

        $this->assertCount(1, $items);
        $this->assertSame('Pelanggan A', $items[0]['pelanggan']['nama']);
    }
}
