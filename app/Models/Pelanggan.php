<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['user_id', 'nama', 'alamat', 'no_hp', 'paket_layanan', 'status'])]
class Pelanggan extends Model
{
    protected $table = 'pelanggan';

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function tagihan(): HasMany
    {
        return $this->hasMany(Tagihan::class);
    }

    public function keluhan(): HasMany
    {
        return $this->hasMany(Keluhan::class);
    }
}
