<?php

namespace Tests\Feature\Api;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_pelanggan_can_register_and_receive_token(): void
    {
        $response = $this->postJson('/api/v1/register', [
            'name' => 'Budi',
            'email' => 'budi@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'role' => User::ROLE_PELANGGAN,
            'nama' => 'Budi Santoso',
            'alamat' => 'Jl. Raya 1',
            'no_hp' => '08123456789',
            'paket_layanan' => 'Premium',
            'status' => 'aktif',
        ]);

        $response
            ->assertCreated()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.user.email', 'budi@example.com')
            ->assertJsonStructure([
                'success',
                'message',
                'data' => [
                    'user' => ['id', 'name', 'email', 'role'],
                    'token',
                ],
            ]);

        $this->assertDatabaseHas('users', [
            'email' => 'budi@example.com',
            'role' => User::ROLE_PELANGGAN,
        ]);

        $this->assertDatabaseHas('pelanggan', [
            'nama' => 'Budi Santoso',
            'paket_layanan' => 'Premium',
        ]);
    }
}
