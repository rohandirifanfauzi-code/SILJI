<?php

namespace Tests\Feature\Api;

use App\Models\Pelanggan;
use App\Models\Tagihan;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class PaginationShapeApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_pelanggan_index_returns_stable_paginated_shape(): void
    {
        $admin = User::factory()->create([
            'role' => User::ROLE_ADMIN,
        ]);

        $customer = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);

        Pelanggan::query()->create([
            'user_id' => $customer->id,
            'nama' => 'Paginated Pelanggan',
            'alamat' => 'Jl. Pagination',
            'no_hp' => '081919191919',
            'paket_layanan' => 'Basic',
            'status' => 'aktif',
        ]);

        Sanctum::actingAs($admin);

        $this->getJson('/api/v1/pelanggan')
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonStructure([
                'success',
                'message',
                'data' => [
                    'data' => [
                        '*' => [
                            'id',
                            'user',
                            'nama',
                            'alamat',
                            'no_hp',
                            'paket_layanan',
                            'status',
                            'created_at',
                        ],
                    ],
                    'links',
                    'meta' => [
                        'current_page',
                        'from',
                        'last_page',
                        'path',
                        'per_page',
                        'to',
                        'total',
                    ],
                ],
            ]);
    }

    public function test_pelanggan_tagihan_index_returns_stable_paginated_shape(): void
    {
        $customer = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);

        $pelanggan = Pelanggan::query()->create([
            'user_id' => $customer->id,
            'nama' => 'Tagihan Pagination',
            'alamat' => 'Jl. Tagihan Pagination',
            'no_hp' => '082929292929',
            'paket_layanan' => 'Premium',
            'status' => 'aktif',
        ]);

        Tagihan::query()->create([
            'pelanggan_id' => $pelanggan->id,
            'jumlah' => 350000,
            'jatuh_tempo' => now()->addDays(5)->toDateString(),
            'status' => 'unpaid',
            'periode_tagihan' => now()->startOfMonth()->toDateString(),
        ]);

        Sanctum::actingAs($customer);

        $this->getJson('/api/v1/tagihan')
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonStructure([
                'success',
                'message',
                'data' => [
                    'data' => [
                        '*' => [
                            'id',
                            'pelanggan',
                            'jumlah',
                            'jatuh_tempo',
                            'status',
                            'periode_tagihan',
                            'created_at',
                        ],
                    ],
                    'links',
                    'meta' => [
                        'current_page',
                        'from',
                        'last_page',
                        'path',
                        'per_page',
                        'to',
                        'total',
                    ],
                ],
            ]);
    }
}
