<?php

namespace App\Services;

use App\Models\Keluhan;
use App\Models\Pelanggan;
use App\Models\Tagihan;
use App\Models\User;

class DashboardService
{
    public function summaryFor(User $user): array
    {
        if ($user->role === User::ROLE_ADMIN) {
            return [
                'role' => $user->role,
                'stats' => [
                    'total_pelanggan' => Pelanggan::query()->count(),
                    'pelanggan_aktif' => Pelanggan::query()->where('status', 'aktif')->count(),
                    'tagihan_aktif' => Tagihan::query()->whereIn('status', ['unpaid', 'overdue'])->count(),
                    'keluhan_open' => Keluhan::query()->whereIn('status', ['open', 'proses'])->count(),
                    'total_teknisi' => User::query()->where('role', User::ROLE_TEKNISI)->count(),
                ],
                'chart' => $this->buildManagementChart(),
            ];
        }

        if ($user->role === User::ROLE_PELANGGAN && $user->pelanggan) {
            return [
                'role' => $user->role,
                'stats' => [
                    'tagihan_aktif' => Tagihan::query()
                        ->where('pelanggan_id', $user->pelanggan->id)
                        ->whereIn('status', ['unpaid', 'overdue'])
                        ->count(),
                    'tagihan_paid' => Tagihan::query()
                        ->where('pelanggan_id', $user->pelanggan->id)
                        ->where('status', 'paid')
                        ->count(),
                    'keluhan_open' => Keluhan::query()
                        ->where('pelanggan_id', $user->pelanggan->id)
                        ->whereIn('status', ['open', 'proses'])
                        ->count(),
                ],
            ];
        }

        if ($user->role === User::ROLE_TEKNISI) {
            return [
                'role' => $user->role,
                'stats' => [
                    'keluhan_ditugaskan' => Keluhan::query()
                        ->where('teknisi_id', $user->id)
                        ->count(),
                    'keluhan_proses' => Keluhan::query()
                        ->where('teknisi_id', $user->id)
                        ->where('status', 'proses')
                        ->count(),
                    'keluhan_selesai' => Keluhan::query()
                        ->where('teknisi_id', $user->id)
                        ->where('status', 'selesai')
                        ->count(),
                ],
            ];
        }

        if ($user->role === User::ROLE_MANAJEMEN) {
            return [
                'role' => $user->role,
                'stats' => [
                    'total_pelanggan' => Pelanggan::query()->count(),
                    'total_pembayaran' => \App\Models\Pembayaran::query()->count(),
                    'total_keluhan' => Keluhan::query()->count(),
                ],
                'chart' => $this->buildManagementChart(),
            ];
        }

        return [
            'role' => $user->role,
            'stats' => [],
        ];
    }

    private function buildManagementChart(): array
    {
        return [
            [
                'label' => 'Pelanggan',
                'value' => Pelanggan::query()->count(),
            ],
            [
                'label' => 'Pembayaran',
                'value' => \App\Models\Pembayaran::query()->count(),
            ],
            [
                'label' => 'Keluhan',
                'value' => Keluhan::query()->count(),
            ],
        ];
    }
}
