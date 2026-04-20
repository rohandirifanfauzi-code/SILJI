<?php

namespace Tests\Feature\Api;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class PelangganAuthorizationTest extends TestCase
{
    use RefreshDatabase;

    public function test_non_admin_cannot_access_admin_pelanggan_endpoint(): void
    {
        $user = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);

        Sanctum::actingAs($user);

        $this->getJson('/api/v1/pelanggan')
            ->assertForbidden()
            ->assertJsonPath('success', false)
            ->assertJsonPath('message', 'Forbidden.');
    }
}
