<?php

use App\Http\Controllers\Web\PortalController;
use Illuminate\Support\Facades\Route;

Route::redirect('/', '/login');

Route::get('/login', [PortalController::class, 'login'])->name('login');
Route::get('/dashboard', [PortalController::class, 'dashboard'])->name('dashboard');
