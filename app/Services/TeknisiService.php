<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Log;

class TeknisiService
{
    public function paginate(): LengthAwarePaginator
    {
        return User::query()
            ->where('role', User::ROLE_TEKNISI)
            ->latest()
            ->paginate(15);
    }

    public function create(array $payload): User
    {
        $teknisi = User::query()->create([
            'name' => $payload['name'],
            'email' => $payload['email'],
            'password' => $payload['password'],
            'role' => User::ROLE_TEKNISI,
        ]);

        Log::info('Teknisi created.', ['teknisi_id' => $teknisi->id]);

        return $teknisi;
    }

    public function update(User $teknisi, array $payload): User
    {
        $teknisi->update($payload);

        Log::info('Teknisi updated.', ['teknisi_id' => $teknisi->id]);

        return $teknisi;
    }

    public function delete(User $teknisi): void
    {
        $teknisi->delete();

        Log::warning('Teknisi deleted.', ['teknisi_id' => $teknisi->id]);
    }
}
