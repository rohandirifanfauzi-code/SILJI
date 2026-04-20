<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TagihanResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'pelanggan' => new PelangganResource($this->whenLoaded('pelanggan')),
            'jumlah' => (float) $this->jumlah,
            'jatuh_tempo' => optional($this->jatuh_tempo)->toDateString(),
            'status' => $this->status,
            'periode_tagihan' => optional($this->periode_tagihan)->toDateString(),
            'created_at' => $this->created_at,
        ];
    }
}
