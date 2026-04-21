<?php

use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\DashboardController;
use App\Http\Controllers\Api\V1\KeluhanController;
use App\Http\Controllers\Api\V1\PelangganController;
use App\Http\Controllers\Api\V1\PembayaranController;
use App\Http\Controllers\Api\V1\TeknisiController;
use App\Http\Controllers\Api\V1\TagihanController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/register', [AuthController::class, 'register']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/dashboard', DashboardController::class);

        Route::middleware('role:admin')->group(function () {
            Route::get('/teknisi', [TeknisiController::class, 'index']);
            Route::post('/teknisi', [TeknisiController::class, 'store']);
            Route::get('/teknisi/{id}', [TeknisiController::class, 'show']);
            Route::put('/teknisi/{id}', [TeknisiController::class, 'update']);
            Route::delete('/teknisi/{id}', [TeknisiController::class, 'destroy']);
            Route::get('/pelanggan', [PelangganController::class, 'index']);
            Route::post('/pelanggan', [PelangganController::class, 'store']);
            Route::get('/pelanggan/{id}', [PelangganController::class, 'show']);
            Route::put('/pelanggan/{id}', [PelangganController::class, 'update']);
            Route::delete('/pelanggan/{id}', [PelangganController::class, 'destroy']);
        });

        Route::middleware('role:admin,pelanggan,teknisi')->group(function () {
            Route::get('/keluhan', [KeluhanController::class, 'index']);
        });

        Route::middleware('role:admin,pelanggan')->group(function () {
            Route::get('/tagihan', [TagihanController::class, 'index']);
            Route::get('/tagihan/{id}', [TagihanController::class, 'show']);

            Route::get('/pembayaran', [PembayaranController::class, 'index']);
            Route::post('/pembayaran', [PembayaranController::class, 'store']);
        });

        Route::middleware('role:admin')->group(function () {
            Route::post('/tagihan', [TagihanController::class, 'store']);
            Route::put('/tagihan/{id}', [TagihanController::class, 'update']);
        });

        Route::middleware('role:pelanggan')->group(function () {
            Route::post('/keluhan', [KeluhanController::class, 'store']);
        });

        Route::middleware('role:admin,teknisi')->group(function () {
            Route::put('/keluhan/{id}', [KeluhanController::class, 'update']);
        });
    });
});
