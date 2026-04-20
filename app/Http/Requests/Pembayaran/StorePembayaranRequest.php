<?php

namespace App\Http\Requests\Pembayaran;

use App\Http\Requests\ApiFormRequest;
use Illuminate\Validation\Rule;

class StorePembayaranRequest extends ApiFormRequest
{
    public function rules(): array
    {
        return [
            'tagihan_id' => ['required', 'exists:tagihan,id'],
            'metode' => ['required', 'string', 'max:100'],
            'tanggal_bayar' => ['required', 'date'],
            'bukti_bayar' => ['nullable', 'file', 'mimes:jpg,jpeg,png,pdf', 'max:2048'],
            'status_konfirmasi' => ['nullable', Rule::in(['pending', 'confirmed', 'rejected'])],
        ];
    }
}
