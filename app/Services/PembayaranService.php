<?php

namespace App\Services;

use App\Models\Pembayaran;
use App\Models\Tagihan;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Log;

class PembayaranService
{
    public function __construct(private readonly TagihanService $tagihanService)
    {
    }

    public function list()
    {
        return Pembayaran::query()->with('tagihan.pelanggan.user')->latest()->paginate(15);
    }

    public function listForUser(User $user)
    {
        $query = Pembayaran::query()->with('tagihan.pelanggan.user')->latest();

        if ($user->role === User::ROLE_PELANGGAN && $user->pelanggan) {
            $query->whereHas('tagihan', fn ($tagihanQuery) => $tagihanQuery->where('pelanggan_id', $user->pelanggan->id));
        }

        return $query->paginate(15);
    }

    public function create(array $payload): Pembayaran
    {
        if (($payload['bukti_bayar'] ?? null) instanceof UploadedFile) {
            $payload['bukti_bayar'] = $payload['bukti_bayar']->store('pembayaran', 'public');
        }

        $payload['status_konfirmasi'] = $payload['status_konfirmasi'] ?? 'pending';

        $pembayaran = Pembayaran::query()->create($payload)->load('tagihan.pelanggan.user');

        $this->tagihanService->syncPaidStatus(Tagihan::query()->findOrFail($payload['tagihan_id']));

        Log::info('Pembayaran created.', ['pembayaran_id' => $pembayaran->id, 'tagihan_id' => $pembayaran->tagihan_id]);

        return $pembayaran;
    }
}
