<?php

namespace App\Http\Requests\Pelanggan;

use App\Http\Requests\ApiFormRequest;
use Illuminate\Validation\Rule;

class UpdatePelangganRequest extends ApiFormRequest
{
    protected function prepareForValidation(): void
    {
        $payload = [];

        if ($this->has('name') || $this->has('user_name')) {
            $payload['user_name'] = $this->input('name', $this->input('user_name'));
        }

        if ($payload !== []) {
            $this->merge($payload);
        }
    }

    public function rules(): array
    {
        $pelangganId = $this->route('id');
        $pelanggan = \App\Models\Pelanggan::query()->find($pelangganId);
        $userId = $pelanggan?->user_id;

        return [
            'user_id' => ['sometimes', 'exists:users,id', Rule::unique('pelanggan', 'user_id')->ignore($pelangganId)],
            'user_name' => ['sometimes', 'string', 'max:255'],
            'email' => ['sometimes', 'email', 'max:255', Rule::unique('users', 'email')->ignore($userId)],
            'password' => ['sometimes', 'string', 'min:8'],
            'nama' => ['sometimes', 'string', 'max:255'],
            'alamat' => ['sometimes', 'string'],
            'no_hp' => ['sometimes', 'string', 'max:30'],
            'paket_layanan' => ['sometimes', 'string', 'max:255'],
            'status' => ['sometimes', Rule::in(['aktif', 'nonaktif'])],
        ];
    }
}
