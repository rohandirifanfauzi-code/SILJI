<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class KeluhanResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'pelanggan' => new PelangganResource($this->whenLoaded('pelanggan')),
            'teknisi' => new UserResource($this->whenLoaded('teknisi')),
            'judul' => $this->judul,
            'deskripsi' => $this->deskripsi,
            'status' => $this->status,
            'hasil_pekerjaan' => $this->hasil_pekerjaan,
            'catatan_penyelesaian' => $this->catatan_penyelesaian,
            'created_at' => $this->created_at,
        ];
    }
}
