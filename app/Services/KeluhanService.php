<?php

namespace App\Services;

use App\Models\Keluhan;
use App\Models\Pelanggan;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Log;

class KeluhanService
{
    public function listFor(User $user)
    {
        $query = Keluhan::query()->with(['pelanggan.user', 'teknisi'])->latest();

        if ($user->role === User::ROLE_PELANGGAN && $user->pelanggan) {
            $query->where('pelanggan_id', $user->pelanggan->id);
        }

        if ($user->role === User::ROLE_TEKNISI) {
            $query->where('teknisi_id', $user->id);
        }

        return $query->paginate(15);
    }

    public function createForCustomer(User $user, array $payload): Keluhan
    {
        /** @var Pelanggan $pelanggan */
        $pelanggan = $user->pelanggan()->firstOrFail();

        $keluhan = Keluhan::query()->create([
            'pelanggan_id' => $pelanggan->id,
            'judul' => $payload['judul'],
            'deskripsi' => $payload['deskripsi'],
            'status' => 'open',
        ])->load(['pelanggan.user', 'teknisi']);

        Log::warning('Keluhan created.', ['keluhan_id' => $keluhan->id, 'pelanggan_id' => $pelanggan->id]);

        return $keluhan;
    }

    public function update(Keluhan $keluhan, array $payload): Keluhan
    {
        if (($payload['hasil_pekerjaan'] ?? null) instanceof UploadedFile) {
            $payload['hasil_pekerjaan'] = $payload['hasil_pekerjaan']->store('keluhan-hasil', 'public');
        }

        $keluhan->update($payload);

        Log::info('Keluhan updated.', ['keluhan_id' => $keluhan->id, 'teknisi_id' => $keluhan->teknisi_id, 'status' => $keluhan->status]);

        return $keluhan->load(['pelanggan.user', 'teknisi']);
    }
}
