@extends('layouts.portal')

@section('title', 'Dashboard | SILJI MyRingNet')
@section('body_class', 'min-h-screen bg-slate-100 text-slate-900')

@section('content')
    <div class="min-h-screen lg:grid lg:grid-cols-[280px_1fr]">
        <aside class="border-b border-slate-800 bg-slate-950 text-slate-100 lg:min-h-screen lg:border-b-0 lg:border-r">
            <div class="flex h-full flex-col px-5 py-6">
                <div class="mb-8">
                    <p class="text-xs font-semibold uppercase tracking-[0.28em] text-blue-300">SILJI</p>
                    <h1 class="mt-2 text-2xl font-semibold">MyRingNet</h1>
                    <p class="mt-2 text-sm text-slate-400">Dashboard layanan internet terpusat.</p>
                </div>

                <div id="sidebar-user" class="mb-6 rounded-3xl border border-white/10 bg-white/5 p-4">
                    <div id="sidebar-user-name" class="font-semibold">Memuat...</div>
                    <div id="sidebar-user-role" class="mt-1 text-sm text-slate-400"></div>
                </div>

                <nav id="sidebar-nav" class="grid gap-2"></nav>

                <div class="mt-auto pt-6">
                    <button id="logout-btn" type="button" class="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10">
                        Logout
                    </button>
                </div>
            </div>
        </aside>

        <main class="px-4 py-5 sm:px-6 lg:px-8">
            <div class="mb-6 flex flex-col gap-4 rounded-[2rem] bg-gradient-to-r from-slate-950 via-slate-900 to-blue-950 px-6 py-6 text-white shadow-panel sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p id="page-eyebrow" class="text-xs font-semibold uppercase tracking-[0.28em] text-blue-200">Dashboard</p>
                    <h2 id="page-title" class="mt-2 text-3xl font-semibold">Ringkasan Sistem</h2>
                    <p id="page-subtitle" class="mt-2 max-w-2xl text-sm text-slate-300">Memuat data operasional terbaru dari API.</p>
                </div>
                <div class="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                    <div class="text-xs uppercase tracking-[0.18em] text-slate-400">Hari ini</div>
                    <div id="today-label" class="mt-1 font-semibold"></div>
                </div>
            </div>

            <div id="global-alert" class="mb-6 hidden rounded-2xl border px-4 py-3 text-sm"></div>

            <section id="section-dashboard" class="grid gap-6"></section>
            <section id="section-pelanggan" class="hidden grid gap-6"></section>
            <section id="section-tagihan" class="hidden grid gap-6"></section>
            <section id="section-pembayaran" class="hidden grid gap-6"></section>
            <section id="section-keluhan" class="hidden grid gap-6"></section>
            <section id="section-teknisi" class="hidden grid gap-6"></section>
        </main>
    </div>
@endsection

@push('scripts')
    <script src="{{ asset('js/silji-dashboard.js') }}" defer></script>
@endpush
