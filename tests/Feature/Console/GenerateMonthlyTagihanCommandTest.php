<?php

namespace Tests\Feature\Console;

use App\Models\Pelanggan;
use App\Models\Tagihan;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class GenerateMonthlyTagihanCommandTest extends TestCase
{
    use RefreshDatabase;

    public function test_command_generates_monthly_tagihan_for_active_pelanggan_only_once(): void
    {
        Carbon::setTestNow(Carbon::create(2026, 4, 1, 0, 5, 0));

        $activeUser = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);
        $inactiveUser = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);

        $activePelanggan = Pelanggan::query()->create([
            'user_id' => $activeUser->id,
            'nama' => 'Pelanggan Aktif',
            'alamat' => 'Jl. Aktif',
            'no_hp' => '081010101010',
            'paket_layanan' => 'Premium',
            'status' => 'aktif',
        ]);

        Pelanggan::query()->create([
            'user_id' => $inactiveUser->id,
            'nama' => 'Pelanggan Nonaktif',
            'alamat' => 'Jl. Nonaktif',
            'no_hp' => '082020202020',
            'paket_layanan' => 'Basic',
            'status' => 'nonaktif',
        ]);

        $this->artisan('app:generate-monthly-tagihan')
            ->expectsOutput('Generated 1 monthly invoices, updated 0 overdue invoices.')
            ->assertSuccessful();

        $this->assertDatabaseHas('tagihan', [
            'pelanggan_id' => $activePelanggan->id,
            'jumlah' => 300000,
            'status' => 'unpaid',
        ]);

        $generatedTagihan = Tagihan::query()
            ->where('pelanggan_id', $activePelanggan->id)
            ->where('status', 'unpaid')
            ->firstOrFail();

        $this->assertSame('2026-05-10', $generatedTagihan->jatuh_tempo->toDateString());
        $this->assertSame('2026-04-01', $generatedTagihan->periode_tagihan->toDateString());

        $this->assertDatabaseCount('tagihan', 1);

        $this->artisan('app:generate-monthly-tagihan')
            ->expectsOutput('Generated 1 monthly invoices, updated 0 overdue invoices.')
            ->assertSuccessful();

        $this->assertDatabaseCount('tagihan', 1);

        Carbon::setTestNow();
    }

    public function test_command_marks_old_unpaid_tagihan_as_overdue(): void
    {
        Carbon::setTestNow(Carbon::create(2026, 4, 20, 8, 0, 0));

        $user = User::factory()->create([
            'role' => User::ROLE_PELANGGAN,
        ]);

        $pelanggan = Pelanggan::query()->create([
            'user_id' => $user->id,
            'nama' => 'Pelanggan Overdue',
            'alamat' => 'Jl. Overdue',
            'no_hp' => '083030303030',
            'paket_layanan' => 'Basic',
            'status' => 'aktif',
        ]);

        $tagihan = Tagihan::query()->create([
            'pelanggan_id' => $pelanggan->id,
            'jumlah' => 150000,
            'jatuh_tempo' => '2026-04-10',
            'status' => 'unpaid',
            'periode_tagihan' => '2026-03-01',
        ]);

        $this->artisan('app:generate-monthly-tagihan')->assertSuccessful();

        $this->assertDatabaseHas('tagihan', [
            'id' => $tagihan->id,
            'status' => 'overdue',
        ]);

        Carbon::setTestNow();
    }
}
