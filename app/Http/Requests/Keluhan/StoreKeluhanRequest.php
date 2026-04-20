<?php

namespace App\Http\Requests\Keluhan;

use App\Http\Requests\ApiFormRequest;

class StoreKeluhanRequest extends ApiFormRequest
{
    public function rules(): array
    {
        return [
            'judul' => ['required', 'string', 'max:255'],
            'deskripsi' => ['required', 'string'],
        ];
    }
}
