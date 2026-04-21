<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Teknisi\StoreTeknisiRequest;
use App\Http\Requests\Teknisi\UpdateTeknisiRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Services\TeknisiService;

class TeknisiController extends Controller
{
    public function __construct(private readonly TeknisiService $teknisiService)
    {
    }

    public function index()
    {
        return $this->successResponse(
            UserResource::collection($this->teknisiService->paginate()),
            'Daftar teknisi berhasil diambil.'
        );
    }

    public function store(StoreTeknisiRequest $request)
    {
        return $this->successResponse(
            new UserResource($this->teknisiService->create($request->validated())),
            'Teknisi berhasil dibuat.',
            201
        );
    }

    public function show(string $id)
    {
        $teknisi = User::query()->where('role', User::ROLE_TEKNISI)->findOrFail($id);

        return $this->successResponse(new UserResource($teknisi), 'Detail teknisi berhasil diambil.');
    }

    public function update(UpdateTeknisiRequest $request, string $id)
    {
        $teknisi = User::query()->where('role', User::ROLE_TEKNISI)->findOrFail($id);

        return $this->successResponse(
            new UserResource($this->teknisiService->update($teknisi, $request->validated())),
            'Teknisi berhasil diperbarui.'
        );
    }

    public function destroy(string $id)
    {
        $teknisi = User::query()->where('role', User::ROLE_TEKNISI)->findOrFail($id);
        $this->teknisiService->delete($teknisi);

        return $this->successResponse(null, 'Teknisi berhasil dihapus.');
    }
}
