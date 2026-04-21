<?php

namespace App\Http\Requests\Tagihan;

use App\Http\Requests\ApiFormRequest;
use Illuminate\Validation\Rule;

class UpdateTagihanRequest extends ApiFormRequest
{
    protected function prepareForValidation(): void
    {
        $payload = [];

        if ($this->has('id_pelanggan') || $this->has('pelanggan_id')) {
            $payload['pelanggan_id'] = $this->input('id_pelanggan', $this->input('pelanggan_id'));
        }

        if ($this->has('status_tagihan') || $this->has('status')) {
            $payload['status'] = $this->input('status_tagihan', $this->input('status'));
        }

        if ($payload !== []) {
            $this->merge($payload);
        }
    }

    public function rules(): array
    {
        return [
            'pelanggan_id' => ['sometimes', 'exists:pelanggan,id'],
            'jumlah' => ['sometimes', 'numeric', 'min:0'],
            'jatuh_tempo' => ['sometimes', 'date'],
            'status' => ['sometimes', Rule::in(['unpaid', 'paid', 'overdue'])],
            'periode_tagihan' => ['sometimes', 'date'],
        ];
    }
}
