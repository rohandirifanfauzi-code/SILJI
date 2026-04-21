<?php

namespace App\Http\Requests\Teknisi;

use App\Http\Requests\ApiFormRequest;

class StoreTeknisiRequest extends ApiFormRequest
{
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8'],
        ];
    }
}
