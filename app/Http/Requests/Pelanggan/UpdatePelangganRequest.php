<?php

namespace App\Http\Requests\Pelanggan;

use App\Http\Requests\ApiFormRequest;
use Illuminate\Validation\Rule;

class UpdatePelangganRequest extends ApiFormRequest
{
    public function rules(): array
    {
        $pelangganId = $this->route('id');

        return [
            'user_id' => ['sometimes', 'exists:users,id', Rule::unique('pelanggan', 'user_id')->ignore($pelangganId)],
            'nama' => ['sometimes', 'string', 'max:255'],
            'alamat' => ['sometimes', 'string'],
            'no_hp' => ['sometimes', 'string', 'max:30'],
            'paket_layanan' => ['sometimes', 'string', 'max:255'],
            'status' => ['sometimes', Rule::in(['aktif', 'nonaktif'])],
        ];
    }
}
