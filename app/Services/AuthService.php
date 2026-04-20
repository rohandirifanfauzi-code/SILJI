<?php

namespace App\Services;

use App\Models\Pelanggan;
use App\Models\Teknisi;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthService
{
    public function register(array $payload): array
    {
        $user = DB::transaction(function () use ($payload) {
            $user = User::query()->create([
                'name' => $payload['name'],
                'email' => $payload['email'],
                'password' => $payload['password'],
                'role' => $payload['role'],
            ]);

            if ($user->role === User::ROLE_PELANGGAN) {
                Pelanggan::query()->create([
                    'user_id' => $user->id,
                    'nama' => $payload['nama'] ?? $user->name,
                    'alamat' => $payload['alamat'] ?? '-',
                    'no_hp' => $payload['no_hp'] ?? '-',
                    'paket_layanan' => $payload['paket_layanan'] ?? 'Belum dipilih',
                    'status' => $payload['status'] ?? 'aktif',
                ]);
            }

            if ($user->role === User::ROLE_TEKNISI) {
                Teknisi::query()->create([
                    'user_id' => $user->id,
                    'nama' => $payload['nama'] ?? $user->name,
                    'no_hp' => $payload['no_hp'] ?? '-',
                ]);
            }

            return $user->load(['pelanggan', 'teknisi']);
        });

        return [
            'user' => $user,
            'token' => $user->createToken('auth-token')->plainTextToken,
        ];
    }

    public function login(array $credentials): array
    {
        $user = User::query()->where('email', $credentials['email'])->first();

        if (! $user || ! Hash::check($credentials['password'], $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Email atau password tidak valid.'],
            ]);
        }

        return [
            'user' => $user->load(['pelanggan', 'teknisi']),
            'token' => $user->createToken($credentials['device_name'] ?? 'auth-token')->plainTextToken,
        ];
    }

    public function logout(User $user): void
    {
        $user->currentAccessToken()?->delete();
    }
}
