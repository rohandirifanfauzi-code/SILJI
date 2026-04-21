<?php

namespace App\Http\Requests\Keluhan;

use App\Http\Requests\ApiFormRequest;
use Illuminate\Validation\Rule;

class UpdateKeluhanRequest extends ApiFormRequest
{
    public function rules(): array
    {
        return [
            'teknisi_id' => ['nullable', 'exists:users,id'],
            'judul' => ['sometimes', 'string', 'max:255'],
            'deskripsi' => ['sometimes', 'string'],
            'status' => ['sometimes', Rule::in(['open', 'proses', 'selesai'])],
            'hasil_pekerjaan' => ['sometimes', 'file', 'mimes:jpg,jpeg,png,pdf', 'max:4096'],
            'catatan_penyelesaian' => ['sometimes', 'nullable', 'string'],
        ];
    }
}
