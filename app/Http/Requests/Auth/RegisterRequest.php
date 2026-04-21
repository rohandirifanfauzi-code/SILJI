<?php

namespace App\Http\Requests\Auth;

use App\Http\Requests\ApiFormRequest;
use Illuminate\Validation\Rule;

class RegisterRequest extends ApiFormRequest
{
    protected function prepareForValidation(): void
    {
        $this->merge([
            'role' => $this->input('role', 'pelanggan'),
            'status' => $this->input('status', 'aktif'),
        ]);
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
            'role' => ['required', Rule::in(['admin', 'pelanggan', 'teknisi', 'manajemen'])],
            'nama' => ['nullable', 'string', 'max:255'],
            'alamat' => ['nullable', 'string'],
            'no_hp' => ['nullable', 'string', 'max:30'],
            'paket_layanan' => ['nullable', 'string', 'max:255'],
            'status' => ['nullable', Rule::in(['aktif', 'nonaktif'])],
        ];
    }
}
