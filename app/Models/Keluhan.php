<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['pelanggan_id', 'teknisi_id', 'judul', 'deskripsi', 'status', 'hasil_pekerjaan', 'catatan_penyelesaian'])]
class Keluhan extends Model
{
    protected $table = 'keluhan';

    public function pelanggan(): BelongsTo
    {
        return $this->belongsTo(Pelanggan::class);
    }

    public function teknisi(): BelongsTo
    {
        return $this->belongsTo(User::class, 'teknisi_id');
    }
}
