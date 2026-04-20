<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Pelanggan\StorePelangganRequest;
use App\Http\Requests\Pelanggan\UpdatePelangganRequest;
use App\Http\Resources\PelangganResource;
use App\Models\Pelanggan;
use App\Services\PelangganService;

class PelangganController extends Controller
{
    public function __construct(private readonly PelangganService $pelangganService)
    {
    }

    public function index()
    {
        return $this->successResponse(PelangganResource::collection($this->pelangganService->list()), 'Daftar pelanggan berhasil diambil.');
    }

    public function store(StorePelangganRequest $request)
    {
        $pelanggan = $this->pelangganService->create($request->validated());

        return $this->successResponse(new PelangganResource($pelanggan), 'Pelanggan berhasil dibuat.', 201);
    }

    public function show(string $id)
    {
        $pelanggan = Pelanggan::query()->with('user')->findOrFail($id);

        return $this->successResponse(new PelangganResource($pelanggan), 'Detail pelanggan berhasil diambil.');
    }

    public function update(UpdatePelangganRequest $request, string $id)
    {
        $pelanggan = Pelanggan::query()->findOrFail($id);
        $pelanggan = $this->pelangganService->update($pelanggan, $request->validated());

        return $this->successResponse(new PelangganResource($pelanggan), 'Pelanggan berhasil diperbarui.');
    }

    public function destroy(string $id)
    {
        $pelanggan = Pelanggan::query()->findOrFail($id);
        $this->pelangganService->delete($pelanggan);

        return $this->successResponse(null, 'Pelanggan berhasil dihapus.');
    }
}
