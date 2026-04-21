<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use Illuminate\Contracts\View\View;

class PortalController extends Controller
{
    public function login(): View
    {
        return view('auth.login');
    }

    public function dashboard(): View
    {
        return view('dashboard');
    }
}
