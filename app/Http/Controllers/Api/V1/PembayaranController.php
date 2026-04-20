<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Pembayaran\StorePembayaranRequest;
use App\Http\Resources\PembayaranResource;
use App\Models\Tagihan;
use App\Models\User;
use App\Services\PembayaranService;
use Illuminate\Http\Request;

class PembayaranController extends Controller
{
    public function __construct(private readonly PembayaranService $pembayaranService)
    {
    }

    public function index(Request $request)
    {
        return $this->successResponse(
            PembayaranResource::collection($this->pembayaranService->listForUser($request->user())),
            'Daftar pembayaran berhasil diambil.'
        );
    }

    public function store(StorePembayaranRequest $request)
    {
        $tagihan = Tagihan::query()->findOrFail($request->validated('tagihan_id'));

        if ($request->user()->role === User::ROLE_PELANGGAN && $request->user()->pelanggan?->id !== $tagihan->pelanggan_id) {
            abort(403);
        }

        $pembayaran = $this->pembayaranService->create($request->validated());

        return $this->successResponse(new PembayaranResource($pembayaran), 'Pembayaran berhasil dibuat.', 201);
    }
}
