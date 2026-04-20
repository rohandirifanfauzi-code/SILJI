<?php

namespace App\Console\Commands;

use App\Services\TagihanService;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('app:generate-monthly-tagihan')]
#[Description('Generate monthly invoices for active customers and mark overdue invoices.')]
class GenerateMonthlyTagihan extends Command
{
    public function __construct(private readonly TagihanService $tagihanService)
    {
        parent::__construct();
    }

    public function handle(): int
    {
        $generated = $this->tagihanService->generateMonthlyInvoices();
        $overdue = $this->tagihanService->markOverdueInvoices();

        $this->info(sprintf('Generated %d monthly invoices, updated %d overdue invoices.', $generated->count(), $overdue));

        return self::SUCCESS;
    }
}
