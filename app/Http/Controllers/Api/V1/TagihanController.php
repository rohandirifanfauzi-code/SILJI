<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Tagihan\StoreTagihanRequest;
use App\Http\Requests\Tagihan\UpdateTagihanRequest;
use App\Http\Resources\TagihanResource;
use App\Models\Tagihan;
use App\Models\User;
use App\Services\TagihanService;
use Illuminate\Http\Request;

class TagihanController extends Controller
{
    public function __construct(private readonly TagihanService $tagihanService)
    {
    }

    public function index(Request $request)
    {
        return $this->successResponse(
            TagihanResource::collection($this->tagihanService->listForUser($request->user())),
            'Daftar tagihan berhasil diambil.'
        );
    }

    public function store(StoreTagihanRequest $request)
    {
        $tagihan = $this->tagihanService->create($request->validated());

        return $this->successResponse(new TagihanResource($tagihan), 'Tagihan berhasil dibuat.', 201);
    }

    public function show(string $id)
    {
        $tagihan = Tagihan::query()->with('pelanggan.user')->findOrFail($id);

        if (request()->user()->role === User::ROLE_PELANGGAN && request()->user()->pelanggan?->id !== $tagihan->pelanggan_id) {
            abort(403);
        }

        return $this->successResponse(new TagihanResource($tagihan), 'Detail tagihan berhasil diambil.');
    }

    public function update(UpdateTagihanRequest $request, string $id)
    {
        $tagihan = Tagihan::query()->findOrFail($id);
        $tagihan = $this->tagihanService->update($tagihan, $request->validated());

        return $this->successResponse(new TagihanResource($tagihan), 'Tagihan berhasil diperbarui.');
    }
}
