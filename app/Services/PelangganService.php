<?php

namespace App\Services;

use App\Models\Pelanggan;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class PelangganService
{
    public function list()
    {
        return Pelanggan::query()->with('user')->latest()->paginate(15);
    }

    public function create(array $payload): Pelanggan
    {
        return DB::transaction(function () use ($payload) {
            if (empty($payload['user_id'])) {
                $user = User::query()->create([
                    'name' => $payload['user_name'] ?? $payload['nama'],
                    'email' => $payload['email'],
                    'password' => $payload['password'],
                    'role' => User::ROLE_PELANGGAN,
                ]);

                $payload['user_id'] = $user->id;
            }

            unset($payload['user_name'], $payload['email'], $payload['password']);

            return Pelanggan::query()->create($payload)->load('user');
        });
    }

    public function update(Pelanggan $pelanggan, array $payload): Pelanggan
    {
        DB::transaction(function () use ($pelanggan, $payload) {
            if ($pelanggan->user) {
                $userPayload = array_filter([
                    'name' => $payload['user_name'] ?? null,
                    'email' => $payload['email'] ?? null,
                    'password' => $payload['password'] ?? null,
                ], fn ($value) => $value !== null);

                if ($userPayload !== []) {
                    $pelanggan->user->update($userPayload);
                }
            }

            unset($payload['user_name'], $payload['email'], $payload['password']);

            $pelanggan->update($payload);
        });

        return $pelanggan->load('user');
    }

    public function delete(Pelanggan $pelanggan): void
    {
        $pelanggan->delete();
    }
}
