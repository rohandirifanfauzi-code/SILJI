<?php

namespace App\Http\Requests\Pelanggan;

use App\Http\Requests\ApiFormRequest;
use Illuminate\Validation\Rule;

class StorePelangganRequest extends ApiFormRequest
{
    protected function prepareForValidation(): void
    {
        $this->merge([
            'user_name' => $this->input('name', $this->input('user_name', $this->input('nama'))),
        ]);
    }

    public function rules(): array
    {
        return [
            'user_id' => ['nullable', 'exists:users,id', 'unique:pelanggan,user_id'],
            'user_name' => ['required_without:user_id', 'string', 'max:255'],
            'email' => ['required_without:user_id', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required_without:user_id', 'string', 'min:8'],
            'nama' => ['required', 'string', 'max:255'],
            'alamat' => ['required', 'string'],
            'no_hp' => ['required', 'string', 'max:30'],
            'paket_layanan' => ['required', 'string', 'max:255'],
            'status' => ['required', Rule::in(['aktif', 'nonaktif'])],
        ];
    }
}
