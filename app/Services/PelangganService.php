<?php

namespace App\Services;

use App\Models\Pelanggan;

class PelangganService
{
    public function list()
    {
        return Pelanggan::query()->with('user')->latest()->paginate(15);
    }

    public function create(array $payload): Pelanggan
    {
        return Pelanggan::query()->create($payload)->load('user');
    }

    public function update(Pelanggan $pelanggan, array $payload): Pelanggan
    {
        $pelanggan->update($payload);

        return $pelanggan->load('user');
    }

    public function delete(Pelanggan $pelanggan): void
    {
        $pelanggan->delete();
    }
}
