<?php

namespace App\Http\Requests\Tagihan;

use App\Http\Requests\ApiFormRequest;
use Illuminate\Validation\Rule;

class UpdateTagihanRequest extends ApiFormRequest
{
    protected function prepareForValidation(): void
    {
        $this->merge([
            'pelanggan_id' => $this->input('id_pelanggan', $this->input('pelanggan_id')),
            'status' => $this->input('status_tagihan', $this->input('status')),
        ]);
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
