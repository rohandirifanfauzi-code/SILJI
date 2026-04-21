<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Services\DashboardService;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function __construct(private readonly DashboardService $dashboardService)
    {
    }

    public function __invoke(Request $request)
    {
        return $this->successResponse(
            $this->dashboardService->summaryFor($request->user()),
            'Ringkasan dashboard berhasil diambil.'
        );
    }
}
