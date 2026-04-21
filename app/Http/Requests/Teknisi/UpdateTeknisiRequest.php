<?php

namespace App\Http\Requests\Teknisi;

use App\Http\Requests\ApiFormRequest;
use Illuminate\Validation\Rule;

class UpdateTeknisiRequest extends ApiFormRequest
{
    public function rules(): array
    {
        return [
            'name' => ['sometimes', 'string', 'max:255'],
            'email' => ['sometimes', 'email', 'max:255', Rule::unique('users', 'email')->ignore($this->route('id'))],
            'password' => ['sometimes', 'string', 'min:8'],
        ];
    }
}
