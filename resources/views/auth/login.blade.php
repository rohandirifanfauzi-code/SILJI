@extends('layouts.portal')

@section('title', 'Login | SILJI MyRingNet')
@section('body_class', 'min-h-screen bg-slate-950 text-slate-100')

@section('content')
    <main class="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.25),_transparent_40%),linear-gradient(180deg,_#020617_0%,_#0b1120_100%)]"></div>
        <div class="absolute -left-24 top-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"></div>
        <div class="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl"></div>

        <section class="relative w-full max-w-md rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div class="mb-8 text-center">
                <p class="mb-3 inline-flex rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-blue-200">
                    SILJI Control
                </p>
                <h1 class="text-4xl font-semibold tracking-tight text-white">MyRingNet</h1>
                <p class="mt-3 text-sm text-slate-400">Masuk untuk mengakses dashboard operasional, billing, dan keluhan.</p>
            </div>

            <div id="error-box" class="mb-4 hidden rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"></div>

            <form id="login-form" class="space-y-5">
                <div>
                    <label for="email" class="mb-2 block text-sm font-medium text-slate-300">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autocomplete="email"
                        class="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-100 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
                        placeholder="admin@silji.test"
                    >
                </div>

                <div>
                    <label for="password" class="mb-2 block text-sm font-medium text-slate-300">Password</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        autocomplete="current-password"
                        class="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-100 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
                        placeholder="Masukkan password"
                    >
                </div>

                <button
                    id="submit-button"
                    type="submit"
                    class="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 px-4 py-3 font-semibold text-white transition hover:from-blue-500 hover:to-cyan-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    Masuk
                </button>
            </form>

            <div class="mt-6 grid grid-cols-2 gap-3 text-xs text-slate-400">
                <div class="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <div class="font-semibold text-slate-200">Admin</div>
                    <div>Kelola pelanggan, tagihan, teknisi.</div>
                </div>
                <div class="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <div class="font-semibold text-slate-200">Pelanggan</div>
                    <div>Lihat tagihan, bayar, buat keluhan.</div>
                </div>
            </div>
        </section>
    </main>
@endsection

@push('scripts')
    <script src="{{ asset('js/silji-auth.js') }}" defer></script>
@endpush
