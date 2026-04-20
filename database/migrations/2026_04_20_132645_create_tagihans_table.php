<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('tagihan', function (Blueprint $table) {
            $table->id();
            $table->foreignId('pelanggan_id')->constrained('pelanggan')->cascadeOnDelete();
            $table->decimal('jumlah', 15, 2);
            $table->date('jatuh_tempo')->index();
            $table->enum('status', ['unpaid', 'paid', 'overdue'])->default('unpaid')->index();
            $table->date('periode_tagihan')->index();
            $table->timestamps();

            $table->unique(['pelanggan_id', 'periode_tagihan']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tagihan');
    }
};
