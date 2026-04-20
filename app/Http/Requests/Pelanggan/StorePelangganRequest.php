<?php

namespace App\Http\Requests\Pelanggan;

use App\Http\Requests\ApiFormRequest;
use Illuminate\Validation\Rule;

class StorePelangganRequest extends ApiFormRequest
{
    public function rules(): array
    {
        return [
            'user_id' => ['required', 'exists:users,id', 'unique:pelanggan,user_id'],
            'nama' => ['required', 'string', 'max:255'],
            'alamat' => ['required', 'string'],
            'no_hp' => ['required', 'string', 'max:30'],
            'paket_layanan' => ['required', 'string', 'max:255'],
            'status' => ['required', Rule::in(['aktif', 'nonaktif'])],
        ];
    }
}
