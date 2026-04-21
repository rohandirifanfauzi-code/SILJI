<?php

namespace App\Services;

use App\Models\Pelanggan;
use App\Models\Tagihan;
use App\Models\User;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Log;

class TagihanService
{
    public function list()
    {
        $this->markOverdueInvoices();

        return Tagihan::query()->with('pelanggan.user')->latest()->paginate(15);
    }

    public function listForUser(User $user)
    {
        $this->markOverdueInvoices();

        $query = Tagihan::query()->with('pelanggan.user')->latest();

        if ($user->role === User::ROLE_PELANGGAN && $user->pelanggan) {
            $query->where('pelanggan_id', $user->pelanggan->id);
        }

        return $query->paginate(15);
    }

    public function create(array $payload): Tagihan
    {
        $payload['periode_tagihan'] = $payload['periode_tagihan'] ?? Carbon::parse($payload['jatuh_tempo'])->startOfMonth()->toDateString();
        $payload['status'] = $payload['status'] ?? 'unpaid';

        $tagihan = Tagihan::query()->create($payload)->load('pelanggan.user');

        Log::info('Tagihan created.', ['tagihan_id' => $tagihan->id, 'pelanggan_id' => $tagihan->pelanggan_id]);

        return $tagihan;
    }

    public function update(Tagihan $tagihan, array $payload): Tagihan
    {
        $tagihan->update($payload);
        $this->syncOverdueStatus($tagihan);

        return $tagihan->load('pelanggan.user');
    }

    public function markOverdueInvoices(): int
    {
        return Tagihan::query()
            ->where('status', 'unpaid')
            ->whereDate('jatuh_tempo', '<', now()->toDateString())
            ->update(['status' => 'overdue']);
    }

    public function generateMonthlyInvoices(?Carbon $period = null): Collection
    {
        $period ??= now()->startOfMonth();
        $periodDate = $period->toDateString();

        return Pelanggan::query()
            ->where('status', 'aktif')
            ->get()
            ->map(function (Pelanggan $pelanggan) use ($period, $periodDate) {
                $existing = Tagihan::query()
                    ->where('pelanggan_id', $pelanggan->id)
                    ->whereDate('periode_tagihan', $periodDate)
                    ->first();

                if ($existing) {
                    return $existing;
                }

                return Tagihan::query()->create([
                    'pelanggan_id' => $pelanggan->id,
                    'periode_tagihan' => $periodDate,
                    'jumlah' => $this->resolvePackagePrice($pelanggan->paket_layanan),
                    'jatuh_tempo' => $period->copy()->addMonth()->day(10)->toDateString(),
                    'status' => 'unpaid',
                ]);
            });
    }

    public function syncPaidStatus(Tagihan $tagihan): void
    {
        if ($tagihan->pembayaran()->where('status_konfirmasi', 'confirmed')->exists()) {
            $tagihan->update(['status' => 'paid']);

            return;
        }

        $this->syncOverdueStatus($tagihan);
    }

    private function syncOverdueStatus(Tagihan $tagihan): void
    {
        $status = Carbon::parse($tagihan->jatuh_tempo)->isPast() ? 'overdue' : 'unpaid';

        if ($tagihan->status !== 'paid') {
            $tagihan->update(['status' => $status]);
        }
    }

    private function resolvePackagePrice(string $paketLayanan): int
    {
        return match (strtolower($paketLayanan)) {
            'basic' => 150000,
            'premium' => 300000,
            default => 200000,
        };
    }
}
