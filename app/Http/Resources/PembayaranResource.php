<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PembayaranResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'tagihan' => new TagihanResource($this->whenLoaded('tagihan')),
            'metode' => $this->metode,
            'tanggal_bayar' => optional($this->tanggal_bayar)->toDateString(),
            'bukti_bayar' => $this->bukti_bayar,
            'status_konfirmasi' => $this->status_konfirmasi,
            'created_at' => $this->created_at,
        ];
    }
}
