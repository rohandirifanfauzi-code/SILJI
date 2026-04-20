<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Keluhan\StoreKeluhanRequest;
use App\Http\Requests\Keluhan\UpdateKeluhanRequest;
use App\Http\Resources\KeluhanResource;
use App\Models\Keluhan;
use App\Models\User;
use App\Services\KeluhanService;
use Illuminate\Http\Request;

class KeluhanController extends Controller
{
    public function __construct(private readonly KeluhanService $keluhanService)
    {
    }

    public function index(Request $request)
    {
        return $this->successResponse(KeluhanResource::collection($this->keluhanService->listFor($request->user())), 'Daftar keluhan berhasil diambil.');
    }

    public function store(StoreKeluhanRequest $request)
    {
        /** @var User $user */
        $user = $request->user();
        $keluhan = $this->keluhanService->createForCustomer($user, $request->validated());

        return $this->successResponse(new KeluhanResource($keluhan), 'Keluhan berhasil dibuat.', 201);
    }

    public function update(UpdateKeluhanRequest $request, string $id)
    {
        $keluhan = Keluhan::query()->findOrFail($id);
        $payload = $request->validated();
        /** @var User $user */
        $user = $request->user();

        if ($user->role === User::ROLE_TEKNISI) {
            unset($payload['teknisi_id']);
        }

        $keluhan = $this->keluhanService->update($keluhan, $payload);

        return $this->successResponse(new KeluhanResource($keluhan), 'Keluhan berhasil diperbarui.');
    }
}
