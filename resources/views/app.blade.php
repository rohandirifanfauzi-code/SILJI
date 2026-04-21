<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>SILJI MyRingNet</title>
    <style>
        :root {
            --brand: #155dfc;
            --brand-dark: #123a9b;
            --brand-soft: #eff6ff;
            --surface: #ffffff;
            --surface-muted: #f8fafc;
            --border: #dbe3f0;
            --text: #10213a;
            --text-soft: #5c6c84;
            --danger: #dc2626;
            --success: #16a34a;
            --warning: #d97706;
            --shadow: 0 20px 50px rgba(16, 33, 58, 0.12);
            --radius: 18px;
        }

        * { box-sizing: border-box; }
        body {
            margin: 0;
            font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
            color: var(--text);
            background: linear-gradient(180deg, #f4f8ff 0%, #eef3fb 100%);
        }

        button, input, select, textarea { font: inherit; }
        button { cursor: pointer; }
        .hidden { display: none !important; }
        .app-shell { min-height: 100vh; }

        .auth-shell {
            min-height: 100vh;
            display: grid;
            grid-template-columns: 1.2fr 0.8fr;
            background:
                radial-gradient(circle at top right, rgba(255,255,255,0.18), transparent 28%),
                linear-gradient(135deg, #1d4ed8 0%, #1e40af 45%, #172554 100%);
        }

        .auth-hero {
            padding: 72px;
            color: white;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }

        .auth-hero h1 {
            font-size: 54px;
            line-height: 1.05;
            margin: 0 0 16px;
            max-width: 520px;
        }

        .auth-hero p { max-width: 520px; color: rgba(255,255,255,0.8); }
        .auth-points { display: grid; gap: 18px; margin-top: 32px; }
        .auth-point {
            background: rgba(255,255,255,0.08);
            border: 1px solid rgba(255,255,255,0.14);
            border-radius: 18px;
            padding: 18px 20px;
        }

        .auth-panel {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 28px;
        }

        .card {
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: var(--radius);
            box-shadow: var(--shadow);
        }

        .auth-card {
            width: min(100%, 480px);
            padding: 34px;
        }

        .brand-badge {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            padding: 10px 14px;
            border-radius: 999px;
            background: rgba(255,255,255,0.12);
            font-size: 14px;
        }

        .auth-tabs {
            display: flex;
            gap: 10px;
            margin: 20px 0 24px;
            background: #eef3fb;
            padding: 6px;
            border-radius: 999px;
        }

        .auth-tab, .nav-btn, .action-btn, .secondary-btn {
            border: 0;
            border-radius: 12px;
            transition: .2s ease;
        }

        .auth-tab {
            flex: 1;
            padding: 12px 16px;
            background: transparent;
            color: var(--text-soft);
            font-weight: 600;
        }

        .auth-tab.active {
            background: var(--surface);
            color: var(--text);
            box-shadow: 0 4px 14px rgba(16, 33, 58, 0.08);
        }

        .field-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
        .field { display: grid; gap: 8px; margin-bottom: 14px; }
        .field.full { grid-column: 1 / -1; }
        .field label { font-size: 14px; color: var(--text-soft); font-weight: 600; }
        .field input, .field select, .field textarea {
            width: 100%;
            border-radius: 14px;
            border: 1px solid var(--border);
            background: #fbfdff;
            padding: 13px 14px;
            outline: none;
        }

        .field textarea { min-height: 108px; resize: vertical; }
        .field input:focus, .field select:focus, .field textarea:focus { border-color: var(--brand); box-shadow: 0 0 0 3px rgba(21,93,252,.12); }

        .action-btn {
            background: linear-gradient(135deg, var(--brand) 0%, #1d4ed8 100%);
            color: white;
            padding: 13px 18px;
            font-weight: 700;
        }
        .action-btn:hover { transform: translateY(-1px); }
        .secondary-btn {
            background: #edf3ff;
            color: var(--brand-dark);
            padding: 11px 16px;
            font-weight: 600;
        }

        .alert {
            margin-bottom: 16px;
            padding: 14px 16px;
            border-radius: 14px;
            font-size: 14px;
        }
        .alert.error { background: #fff1f2; color: #9f1239; border: 1px solid #fecdd3; }
        .alert.success { background: #f0fdf4; color: #166534; border: 1px solid #bbf7d0; }

        .main-shell { display: grid; grid-template-columns: 280px 1fr; min-height: 100vh; }
        .sidebar {
            background: linear-gradient(180deg, #0f172a 0%, #13254a 100%);
            color: white;
            padding: 26px 22px;
            position: sticky;
            top: 0;
            height: 100vh;
        }
        .sidebar h2 { margin: 0; }
        .sidebar small { color: rgba(255,255,255,0.6); }
        .nav-group { margin-top: 28px; display: grid; gap: 8px; }
        .nav-btn {
            width: 100%;
            text-align: left;
            padding: 13px 14px;
            background: transparent;
            color: rgba(255,255,255,0.78);
            font-weight: 600;
        }
        .nav-btn.active, .nav-btn:hover {
            background: rgba(255,255,255,0.12);
            color: white;
        }

        .sidebar-footer {
            margin-top: auto;
            padding-top: 24px;
            display: grid;
            gap: 10px;
        }

        .user-pill {
            padding: 14px;
            border-radius: 16px;
            background: rgba(255,255,255,0.08);
            border: 1px solid rgba(255,255,255,0.12);
        }

        .content { padding: 28px; }
        .topbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 16px;
            margin-bottom: 24px;
        }
        .topbar h1 { margin: 0 0 4px; }
        .topbar p { margin: 0; color: var(--text-soft); }

        .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 18px;
            margin-bottom: 24px;
        }
        .stat-card { padding: 20px; }
        .stat-card small { color: var(--text-soft); }
        .stat-card strong { display: block; font-size: 34px; margin-top: 6px; }

        .panel-grid {
            display: grid;
            grid-template-columns: 1.15fr .85fr;
            gap: 22px;
        }
        .module-card { padding: 22px; }
        .module-card h3 { margin: 0 0 6px; }
        .module-card p.sub { margin: 0 0 18px; color: var(--text-soft); }
        .list-row {
            display: flex;
            justify-content: space-between;
            gap: 12px;
            padding: 14px 0;
            border-top: 1px solid #eef3fb;
        }

        .badge {
            display: inline-flex;
            align-items: center;
            padding: 5px 10px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 700;
        }
        .badge.unpaid, .badge.open { background: #fff7ed; color: var(--warning); }
        .badge.overdue, .badge.rejected { background: #fff1f2; color: #be123c; }
        .badge.paid, .badge.confirmed, .badge.selesai, .badge.aktif { background: #f0fdf4; color: var(--success); }
        .badge.proses, .badge.pending { background: #eff6ff; color: var(--brand); }
        .badge.nonaktif { background: #f1f5f9; color: #475569; }

        .table-wrap { overflow: auto; border: 1px solid var(--border); border-radius: 16px; background: white; }
        table { width: 100%; border-collapse: collapse; min-width: 760px; }
        th, td { padding: 14px 16px; border-bottom: 1px solid #edf2fb; text-align: left; font-size: 14px; }
        th { background: #f8fbff; color: var(--text-soft); font-size: 12px; text-transform: uppercase; letter-spacing: .04em; }
        td.actions { display: flex; gap: 8px; }
        .mini-btn {
            border: 0;
            border-radius: 10px;
            padding: 8px 10px;
            font-size: 12px;
            font-weight: 700;
        }
        .mini-btn.edit { background: #eff6ff; color: var(--brand-dark); }
        .mini-btn.delete { background: #fff1f2; color: #be123c; }

        .stack { display: grid; gap: 22px; }
        .toolbar { display: flex; justify-content: space-between; gap: 14px; align-items: center; margin-bottom: 18px; }
        .toolbar .inline { display: flex; gap: 10px; align-items: center; }
        .muted { color: var(--text-soft); }
        .small { font-size: 13px; }

        @media (max-width: 1100px) {
            .auth-shell, .main-shell, .panel-grid { grid-template-columns: 1fr; }
            .auth-hero { padding: 36px 28px 10px; }
            .auth-panel { padding-top: 0; }
            .sidebar { position: relative; height: auto; }
            .content { padding: 18px; }
        }

        @media (max-width: 720px) {
            .field-grid { grid-template-columns: 1fr; }
            .topbar, .toolbar { flex-direction: column; align-items: stretch; }
            .auth-card, .module-card, .stat-card { padding: 18px; }
        }
    </style>
</head>
<body>
<div id="app" class="app-shell">
    <div id="auth-view" class="auth-shell">
        <section class="auth-hero">
            <div>
                <div class="brand-badge">SILJI MyRingNet</div>
                <h1>ISP operations yang rapi, cepat, dan tidak lagi tergantung chat manual.</h1>
                <p>UI mengikuti desain Figma dan langsung terhubung ke backend Laravel API. Login, pelanggan, tagihan, pembayaran, dan keluhan berjalan dalam satu alur.</p>
                <div class="auth-points">
                    <div class="auth-point">Autentikasi token bearer dengan Sanctum, tanpa redirect ke route `login`.</div>
                    <div class="auth-point">Role-based access untuk admin, pelanggan, dan teknisi.</div>
                    <div class="auth-point">Dashboard operasional dengan ringkasan billing dan complaint handling.</div>
                </div>
            </div>
            <p class="small">SILJI = Sistem Informasi Layanan Jaringan Internet MyRingNet</p>
        </section>

        <section class="auth-panel">
            <div class="auth-card card">
                <h2 style="margin:0;">Akses Sistem</h2>
                <p class="muted" style="margin:8px 0 0;">Masuk atau daftar pelanggan baru.</p>

                <div class="auth-tabs">
                    <button id="tab-login" class="auth-tab active" type="button">Login</button>
                    <button id="tab-register" class="auth-tab" type="button">Register</button>
                </div>

                <div id="auth-alert" class="alert error hidden"></div>

                <form id="login-form">
                    <div class="field">
                        <label for="login-email">Email</label>
                        <input id="login-email" name="email" type="email" placeholder="admin@silji.test" required>
                    </div>
                    <div class="field">
                        <label for="login-password">Password</label>
                        <input id="login-password" name="password" type="password" placeholder="Masukkan password" required>
                    </div>
                    <button class="action-btn" style="width:100%;" type="submit">Masuk ke Dashboard</button>
                </form>

                <form id="register-form" class="hidden">
                    <div class="field-grid">
                        <div class="field">
                            <label for="register-name">Nama Lengkap</label>
                            <input id="register-name" name="name" type="text" required>
                        </div>
                        <div class="field">
                            <label for="register-email">Email</label>
                            <input id="register-email" name="email" type="email" required>
                        </div>
                        <div class="field">
                            <label for="register-password">Password</label>
                            <input id="register-password" name="password" type="password" minlength="8" required>
                        </div>
                        <div class="field">
                            <label for="register-password-confirmation">Konfirmasi Password</label>
                            <input id="register-password-confirmation" name="password_confirmation" type="password" minlength="8" required>
                        </div>
                        <div class="field full">
                            <label for="register-alamat">Alamat</label>
                            <textarea id="register-alamat" name="alamat" required></textarea>
                        </div>
                        <div class="field">
                            <label for="register-no_hp">No HP</label>
                            <input id="register-no_hp" name="no_hp" type="text" required>
                        </div>
                        <div class="field">
                            <label for="register-paket">Paket Layanan</label>
                            <select id="register-paket" name="paket_layanan">
                                <option value="Basic">Basic</option>
                                <option value="Premium">Premium</option>
                            </select>
                        </div>
                    </div>
                    <button class="action-btn" style="width:100%;" type="submit">Daftar Sebagai Pelanggan</button>
                </form>
            </div>
        </section>
    </div>

    <div id="main-view" class="main-shell hidden">
        <aside class="sidebar">
            <div>
                <h2>SILJI</h2>
                <small>MyRingNet Control Center</small>
            </div>
            <div class="nav-group" id="nav-menu"></div>
            <div class="sidebar-footer">
                <div class="user-pill">
                    <div id="user-name" style="font-weight:700;"></div>
                    <div id="user-role" class="small" style="color: rgba(255,255,255,.7);"></div>
                </div>
                <button id="logout-btn" class="secondary-btn" type="button">Logout</button>
            </div>
        </aside>

        <main class="content">
            <div class="topbar">
                <div>
                    <h1 id="page-title">Dashboard</h1>
                    <p id="page-subtitle">Ringkasan operasional SILJI MyRingNet.</p>
                </div>
                <div class="small muted" id="today-label"></div>
            </div>

            <div id="global-alert" class="alert hidden"></div>

            <section id="section-dashboard" class="stack"></section>
            <section id="section-pelanggan" class="stack hidden"></section>
            <section id="section-tagihan" class="stack hidden"></section>
            <section id="section-pembayaran" class="stack hidden"></section>
            <section id="section-keluhan" class="stack hidden"></section>
        </main>
    </div>
</div>

<script>
(() => {
    const API_BASE = '/api/v1';
    const state = {
        token: localStorage.getItem('silji_token') || '',
        user: null,
        activeSection: 'dashboard',
        dashboard: null,
        pelanggan: [],
        tagihan: [],
        pembayaran: [],
        keluhan: [],
        teknisi: [],
    };

    const sectionTitles = {
        dashboard: ['Dashboard', 'Ringkasan operasional SILJI MyRingNet.'],
        pelanggan: ['Pelanggan', 'Kelola akun dan profil pelanggan.'],
        tagihan: ['Tagihan', 'Pantau status unpaid, paid, dan overdue.'],
        pembayaran: ['Pembayaran', 'Catat pembayaran dan sinkronkan ke tagihan.'],
        keluhan: ['Keluhan', 'Kelola tiket gangguan pelanggan dan assignment teknisi.'],
    };

    const roleLabels = {
        admin: 'Administrator',
        pelanggan: 'Pelanggan',
        teknisi: 'Teknisi',
    };

    const qs = (selector) => document.querySelector(selector);
    const qsa = (selector) => Array.from(document.querySelectorAll(selector));
    const authView = qs('#auth-view');
    const mainView = qs('#main-view');
    const authAlert = qs('#auth-alert');
    const globalAlert = qs('#global-alert');

    function showAlert(target, type, message) {
        target.textContent = message;
        target.className = `alert ${type}`;
    }

    function hideAlert(target) {
        target.className = 'alert hidden';
        target.textContent = '';
    }

    function setToken(token) {
        state.token = token || '';
        if (state.token) {
            localStorage.setItem('silji_token', state.token);
        } else {
            localStorage.removeItem('silji_token');
        }
    }

    async function api(path, options = {}) {
        const headers = {
            'Accept': 'application/json',
            ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
            ...(options.headers || {}),
        };

        if (state.token) {
            headers.Authorization = `Bearer ${state.token}`;
        }

        const response = await fetch(`${API_BASE}${path}`, {
            ...options,
            headers,
        });

        const payload = await response.json().catch(() => ({
            success: false,
            message: 'Respons server tidak valid.',
            data: {}
        }));

        if (response.status === 401) {
            handleLogout(false);
            throw new Error(payload.message || 'Sesi berakhir.');
        }

        if (!response.ok || payload.success === false) {
            throw new Error(payload.message || 'Permintaan gagal.');
        }

        return payload;
    }

    function formatCurrency(value) {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(value || 0));
    }

    function formatDate(value) {
        if (!value) return '-';
        return new Date(value).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    }

    function getCollectionItems(payload) {
        if (Array.isArray(payload)) return payload;
        if (Array.isArray(payload?.data)) return payload.data;
        return [];
    }

    function openSection(section) {
        state.activeSection = section;
        Object.keys(sectionTitles).forEach((key) => {
            qs(`#section-${key}`)?.classList.toggle('hidden', key !== section);
        });
        qsa('.nav-btn').forEach((button) => button.classList.toggle('active', button.dataset.section === section));
        qs('#page-title').textContent = sectionTitles[section][0];
        qs('#page-subtitle').textContent = sectionTitles[section][1];
    }

    function buildNav() {
        const nav = qs('#nav-menu');
        const items = [{ key: 'dashboard', label: 'Dashboard' }];

        if (state.user.role === 'admin') {
            items.push({ key: 'pelanggan', label: 'Pelanggan' }, { key: 'tagihan', label: 'Tagihan' }, { key: 'pembayaran', label: 'Pembayaran' }, { key: 'keluhan', label: 'Keluhan' });
        }
        if (state.user.role === 'pelanggan') {
            items.push({ key: 'tagihan', label: 'Tagihan Saya' }, { key: 'pembayaran', label: 'Pembayaran Saya' }, { key: 'keluhan', label: 'Keluhan Saya' });
        }
        if (state.user.role === 'teknisi') {
            items.push({ key: 'keluhan', label: 'Tugas Keluhan' });
        }

        nav.innerHTML = items.map((item) => `<button type="button" class="nav-btn ${item.key === state.activeSection ? 'active' : ''}" data-section="${item.key}">${item.label}</button>`).join('');
        qsa('.nav-btn').forEach((button) => button.addEventListener('click', () => openSection(button.dataset.section)));
    }

    function renderDashboard() {
        const target = qs('#section-dashboard');
        const stats = state.dashboard?.stats || {};
        const cards = Object.entries(stats).map(([key, value]) => `
            <article class="card stat-card">
                <small>${key.replaceAll('_', ' ')}</small>
                <strong>${value}</strong>
            </article>
        `).join('');

        target.innerHTML = `
            <div class="stats">${cards || '<article class="card stat-card"><small>Info</small><strong>0</strong></article>'}</div>
            <div class="panel-grid">
                <section class="card module-card">
                    <h3>Ringkasan Sistem</h3>
                    <p class="sub">Statistik diambil langsung dari API dashboard sesuai role aktif.</p>
                    <div class="list-row"><div><strong>Role aktif</strong><div class="muted small">${roleLabels[state.user.role] || state.user.role}</div></div><span class="badge ${state.user.role === 'admin' ? 'confirmed' : 'pending'}">${state.user.role}</span></div>
                    <div class="list-row"><div><strong>Status auth</strong><div class="muted small">Sanctum token bearer tersimpan di frontend</div></div><span class="badge confirmed">aktif</span></div>
                    <div class="list-row"><div><strong>API mode</strong><div class="muted small">Semua request menggunakan JSON dan header Authorization</div></div><span class="badge confirmed">API-first</span></div>
                </section>
                <section class="card module-card">
                    <h3>Aksi Cepat</h3>
                    <p class="sub">Navigasi disesuaikan dengan hak akses pengguna.</p>
                    <div class="stack">
                        ${state.user.role === 'admin' ? '<button class="secondary-btn" data-quick="pelanggan">Tambah pelanggan baru</button><button class="secondary-btn" data-quick="tagihan">Buat tagihan</button><button class="secondary-btn" data-quick="keluhan">Atur keluhan</button>' : ''}
                        ${state.user.role === 'pelanggan' ? '<button class="secondary-btn" data-quick="pembayaran">Input pembayaran</button><button class="secondary-btn" data-quick="keluhan">Buat keluhan</button>' : ''}
                        ${state.user.role === 'teknisi' ? '<button class="secondary-btn" data-quick="keluhan">Lihat tugas teknisi</button>' : ''}
                    </div>
                </section>
            </div>
        `;

        target.querySelectorAll('[data-quick]').forEach((button) => {
            button.addEventListener('click', () => openSection(button.dataset.quick));
        });
    }

    function renderPelanggan() {
        const target = qs('#section-pelanggan');
        if (state.user.role !== 'admin') {
            target.innerHTML = '';
            return;
        }

        target.innerHTML = `
            <section class="card module-card">
                <div class="toolbar">
                    <div>
                        <h3>Tambah Pelanggan</h3>
                        <p class="sub">Endpoint ini membuat akun user + profil pelanggan sekaligus.</p>
                    </div>
                </div>
                <form id="pelanggan-form">
                    <input type="hidden" name="id">
                    <div class="field-grid">
                        <div class="field"><label>Nama User</label><input name="name" required></div>
                        <div class="field"><label>Email Login</label><input name="email" type="email" required></div>
                        <div class="field"><label>Password</label><input name="password" type="password" minlength="8"></div>
                        <div class="field"><label>Nama Pelanggan</label><input name="nama" required></div>
                        <div class="field full"><label>Alamat</label><textarea name="alamat" required></textarea></div>
                        <div class="field"><label>No HP</label><input name="no_hp" required></div>
                        <div class="field"><label>Paket Layanan</label><select name="paket_layanan"><option>Basic</option><option>Premium</option></select></div>
                        <div class="field"><label>Status</label><select name="status"><option value="aktif">aktif</option><option value="nonaktif">nonaktif</option></select></div>
                    </div>
                    <div class="toolbar" style="margin-top:8px;">
                        <button class="action-btn" type="submit">Simpan Pelanggan</button>
                        <button class="secondary-btn hidden" id="pelanggan-cancel" type="button">Batal Edit</button>
                    </div>
                </form>
            </section>
            <section class="card module-card">
                <h3>Daftar Pelanggan</h3>
                <p class="sub">Data dari GET /api/v1/pelanggan.</p>
                <div class="table-wrap">
                    <table>
                        <thead><tr><th>Nama</th><th>Email</th><th>Paket</th><th>Status</th><th>No HP</th><th>Aksi</th></tr></thead>
                        <tbody>
                            ${state.pelanggan.map((item) => `
                                <tr>
                                    <td>${item.nama}</td>
                                    <td>${item.user?.email || '-'}</td>
                                    <td>${item.paket_layanan}</td>
                                    <td><span class="badge ${item.status}">${item.status}</span></td>
                                    <td>${item.no_hp}</td>
                                    <td class="actions">
                                        <button class="mini-btn edit" data-edit="${item.id}">Edit</button>
                                        <button class="mini-btn delete" data-delete="${item.id}">Hapus</button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </section>
        `;

        const form = qs('#pelanggan-form');
        const cancelButton = qs('#pelanggan-cancel');

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            hideAlert(globalAlert);
            const data = Object.fromEntries(new FormData(form).entries());
            const id = data.id;
            delete data.id;
            if (!data.password) delete data.password;

            try {
                await api(id ? `/pelanggan/${id}` : '/pelanggan', {
                    method: id ? 'PUT' : 'POST',
                    body: JSON.stringify(data),
                });
                form.reset();
                form.querySelector('input[name="id"]').value = '';
                cancelButton.classList.add('hidden');
                await loadPelanggan();
                showAlert(globalAlert, 'success', 'Pelanggan berhasil disimpan.');
            } catch (error) {
                showAlert(globalAlert, 'error', error.message);
            }
        });

        cancelButton.addEventListener('click', () => {
            form.reset();
            form.querySelector('input[name="id"]').value = '';
            cancelButton.classList.add('hidden');
        });

        target.querySelectorAll('[data-edit]').forEach((button) => {
            button.addEventListener('click', () => {
                const item = state.pelanggan.find((row) => String(row.id) === button.dataset.edit);
                if (!item) return;
                form.querySelector('input[name="id"]').value = item.id;
                form.name.value = item.user?.name || item.nama;
                form.email.value = item.user?.email || '';
                form.password.value = '';
                form.nama.value = item.nama;
                form.alamat.value = item.alamat;
                form.no_hp.value = item.no_hp;
                form.paket_layanan.value = item.paket_layanan;
                form.status.value = item.status;
                cancelButton.classList.remove('hidden');
                openSection('pelanggan');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });

        target.querySelectorAll('[data-delete]').forEach((button) => {
            button.addEventListener('click', async () => {
                if (!confirm('Hapus pelanggan ini?')) return;
                try {
                    await api(`/pelanggan/${button.dataset.delete}`, { method: 'DELETE' });
                    await loadPelanggan();
                    showAlert(globalAlert, 'success', 'Pelanggan berhasil dihapus.');
                } catch (error) {
                    showAlert(globalAlert, 'error', error.message);
                }
            });
        });
    }

    function renderTagihan() {
        const target = qs('#section-tagihan');
        const canManage = state.user.role === 'admin';
        target.innerHTML = `
            ${canManage ? `
            <section class="card module-card">
                <h3>${'Buat / Update Tagihan'}</h3>
                <p class="sub">Gunakan form ini untuk membuat tagihan pelanggan atau mengubah statusnya.</p>
                <form id="tagihan-form">
                    <input type="hidden" name="id">
                    <div class="field-grid">
                        <div class="field">
                            <label>Pelanggan</label>
                            <select name="id_pelanggan" required>
                                <option value="">Pilih pelanggan</option>
                                ${state.pelanggan.map((item) => `<option value="${item.id}">${item.nama}</option>`).join('')}
                            </select>
                        </div>
                        <div class="field"><label>Jumlah</label><input name="jumlah" type="number" min="0" required></div>
                        <div class="field"><label>Jatuh Tempo</label><input name="jatuh_tempo" type="date" required></div>
                        <div class="field"><label>Status</label><select name="status_tagihan"><option value="unpaid">unpaid</option><option value="paid">paid</option><option value="overdue">overdue</option></select></div>
                    </div>
                    <div class="toolbar" style="margin-top:8px;">
                        <button class="action-btn" type="submit">Simpan Tagihan</button>
                        <button class="secondary-btn hidden" id="tagihan-cancel" type="button">Batal Edit</button>
                    </div>
                </form>
            </section>` : ''}
            <section class="card module-card">
                <h3>Daftar Tagihan</h3>
                <p class="sub">Data dari GET /api/v1/tagihan.</p>
                <div class="table-wrap">
                    <table>
                        <thead><tr><th>Pelanggan</th><th>Jumlah</th><th>Jatuh Tempo</th><th>Status</th><th>Periode</th>${canManage ? '<th>Aksi</th>' : ''}</tr></thead>
                        <tbody>
                            ${state.tagihan.map((item) => `
                                <tr>
                                    <td>${item.pelanggan?.nama || '-'}</td>
                                    <td>${formatCurrency(item.jumlah)}</td>
                                    <td>${formatDate(item.jatuh_tempo)}</td>
                                    <td><span class="badge ${item.status}">${item.status}</span></td>
                                    <td>${formatDate(item.periode_tagihan)}</td>
                                    ${canManage ? `<td class="actions"><button class="mini-btn edit" data-edit="${item.id}">Edit</button></td>` : ''}
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </section>
        `;

        if (!canManage) return;

        const form = qs('#tagihan-form');
        const cancelButton = qs('#tagihan-cancel');

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            hideAlert(globalAlert);
            const data = Object.fromEntries(new FormData(form).entries());
            const id = data.id;
            delete data.id;
            try {
                await api(id ? `/tagihan/${id}` : '/tagihan', {
                    method: id ? 'PUT' : 'POST',
                    body: JSON.stringify(data),
                });
                form.reset();
                form.querySelector('input[name="id"]').value = '';
                cancelButton.classList.add('hidden');
                await loadTagihan();
                showAlert(globalAlert, 'success', 'Tagihan berhasil disimpan.');
            } catch (error) {
                showAlert(globalAlert, 'error', error.message);
            }
        });

        cancelButton.addEventListener('click', () => {
            form.reset();
            form.querySelector('input[name="id"]').value = '';
            cancelButton.classList.add('hidden');
        });

        target.querySelectorAll('[data-edit]').forEach((button) => {
            button.addEventListener('click', () => {
                const item = state.tagihan.find((row) => String(row.id) === button.dataset.edit);
                if (!item) return;
                form.querySelector('input[name="id"]').value = item.id;
                form.id_pelanggan.value = item.pelanggan?.id || '';
                form.jumlah.value = item.jumlah;
                form.jatuh_tempo.value = item.jatuh_tempo;
                form.status_tagihan.value = item.status;
                cancelButton.classList.remove('hidden');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });
    }

    function renderPembayaran() {
        const target = qs('#section-pembayaran');
        const canConfirm = state.user.role === 'admin';
        const availableTagihan = state.tagihan.filter((item) => item.status !== 'paid');
        target.innerHTML = `
            <section class="card module-card">
                <h3>Input Pembayaran</h3>
                <p class="sub">${canConfirm ? 'Admin dapat langsung mengonfirmasi pembayaran.' : 'Pelanggan mengirim pembayaran ke sistem.'}</p>
                <form id="pembayaran-form">
                    <div class="field-grid">
                        <div class="field">
                            <label>Tagihan</label>
                            <select name="tagihan_id" required>
                                <option value="">Pilih tagihan</option>
                                ${availableTagihan.map((item) => `<option value="${item.id}">${item.pelanggan?.nama || 'Tagihan'} - ${formatCurrency(item.jumlah)}</option>`).join('')}
                            </select>
                        </div>
                        <div class="field"><label>Metode</label><input name="metode" value="transfer" required></div>
                        <div class="field"><label>Tanggal Bayar</label><input name="tanggal_bayar" type="date" required></div>
                        <div class="field"><label>Status Konfirmasi</label><select name="status_konfirmasi">${canConfirm ? '<option value="confirmed">confirmed</option>' : ''}<option value="pending" selected>pending</option><option value="rejected">rejected</option></select></div>
                    </div>
                    <button class="action-btn" type="submit">Simpan Pembayaran</button>
                </form>
            </section>
            <section class="card module-card">
                <h3>Riwayat Pembayaran</h3>
                <p class="sub">Data dari GET /api/v1/pembayaran.</p>
                <div class="table-wrap">
                    <table>
                        <thead><tr><th>Pelanggan</th><th>Metode</th><th>Tanggal</th><th>Status</th><th>Tagihan</th></tr></thead>
                        <tbody>
                            ${state.pembayaran.map((item) => `
                                <tr>
                                    <td>${item.tagihan?.pelanggan?.nama || '-'}</td>
                                    <td>${item.metode}</td>
                                    <td>${formatDate(item.tanggal_bayar)}</td>
                                    <td><span class="badge ${item.status_konfirmasi}">${item.status_konfirmasi}</span></td>
                                    <td>${formatCurrency(item.tagihan?.jumlah || 0)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </section>
        `;

        qs('#pembayaran-form').addEventListener('submit', async (event) => {
            event.preventDefault();
            hideAlert(globalAlert);
            const data = Object.fromEntries(new FormData(event.currentTarget).entries());
            try {
                await api('/pembayaran', {
                    method: 'POST',
                    body: JSON.stringify(data),
                });
                event.currentTarget.reset();
                await Promise.all([loadPembayaran(), loadTagihan(), loadDashboard()]);
                showAlert(globalAlert, 'success', 'Pembayaran berhasil disimpan.');
            } catch (error) {
                showAlert(globalAlert, 'error', error.message);
            }
        });
    }

    function renderKeluhan() {
        const target = qs('#section-keluhan');
        const canCreate = state.user.role === 'pelanggan';
        const canAssign = state.user.role === 'admin';
        const canUpdate = state.user.role === 'admin' || state.user.role === 'teknisi';

        target.innerHTML = `
            ${canCreate ? `
            <section class="card module-card">
                <h3>Buat Keluhan</h3>
                <p class="sub">Pelanggan membuat tiket gangguan ke sistem.</p>
                <form id="keluhan-create-form">
                    <div class="field"><label>Judul</label><input name="judul" required></div>
                    <div class="field"><label>Deskripsi</label><textarea name="deskripsi" required></textarea></div>
                    <button class="action-btn" type="submit">Kirim Keluhan</button>
                </form>
            </section>` : ''}
            ${canUpdate ? `
            <section class="card module-card">
                <h3>Update Keluhan</h3>
                <p class="sub">${canAssign ? 'Admin dapat assign teknisi dan ubah status.' : 'Teknisi dapat memperbarui status pengerjaan.'}</p>
                <form id="keluhan-update-form">
                    <div class="field-grid">
                        <div class="field">
                            <label>Keluhan</label>
                            <select name="id" required>
                                <option value="">Pilih keluhan</option>
                                ${state.keluhan.map((item) => `<option value="${item.id}">#${item.id} - ${item.judul}</option>`).join('')}
                            </select>
                        </div>
                        ${canAssign ? `
                        <div class="field">
                            <label>Teknisi</label>
                            <select name="teknisi_id">
                                <option value="">Belum ditugaskan</option>
                                ${state.teknisi.map((item) => `<option value="${item.id}">${item.nama}</option>`).join('')}
                            </select>
                        </div>` : ''}
                        <div class="field">
                            <label>Status</label>
                            <select name="status">
                                <option value="open">open</option>
                                <option value="proses">proses</option>
                                <option value="selesai">selesai</option>
                            </select>
                        </div>
                    </div>
                    <button class="action-btn" type="submit">Update Keluhan</button>
                </form>
            </section>` : ''}
            <section class="card module-card">
                <h3>Daftar Keluhan</h3>
                <p class="sub">Data dari GET /api/v1/keluhan.</p>
                <div class="table-wrap">
                    <table>
                        <thead><tr><th>ID</th><th>Pelanggan</th><th>Judul</th><th>Status</th><th>Teknisi</th><th>Dibuat</th></tr></thead>
                        <tbody>
                            ${state.keluhan.map((item) => `
                                <tr>
                                    <td>#${item.id}</td>
                                    <td>${item.pelanggan?.nama || '-'}</td>
                                    <td>${item.judul}</td>
                                    <td><span class="badge ${item.status}">${item.status}</span></td>
                                    <td>${item.teknisi?.nama || '-'}</td>
                                    <td>${formatDate(item.created_at)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </section>
        `;

        qs('#keluhan-create-form')?.addEventListener('submit', async (event) => {
            event.preventDefault();
            const data = Object.fromEntries(new FormData(event.currentTarget).entries());
            try {
                await api('/keluhan', { method: 'POST', body: JSON.stringify(data) });
                event.currentTarget.reset();
                await Promise.all([loadKeluhan(), loadDashboard()]);
                showAlert(globalAlert, 'success', 'Keluhan berhasil dibuat.');
            } catch (error) {
                showAlert(globalAlert, 'error', error.message);
            }
        });

        qs('#keluhan-update-form')?.addEventListener('submit', async (event) => {
            event.preventDefault();
            const data = Object.fromEntries(new FormData(event.currentTarget).entries());
            const id = data.id;
            delete data.id;
            if (!canAssign) delete data.teknisi_id;
            if (!data.teknisi_id) delete data.teknisi_id;
            try {
                await api(`/keluhan/${id}`, { method: 'PUT', body: JSON.stringify(data) });
                await Promise.all([loadKeluhan(), loadDashboard()]);
                showAlert(globalAlert, 'success', 'Keluhan berhasil diperbarui.');
            } catch (error) {
                showAlert(globalAlert, 'error', error.message);
            }
        });
    }

    async function loadDashboard() {
        const payload = await api('/dashboard');
        state.dashboard = payload.data;
        renderDashboard();
    }

    async function loadPelanggan() {
        if (state.user.role !== 'admin') return;
        const payload = await api('/pelanggan');
        state.pelanggan = getCollectionItems(payload.data);
        renderPelanggan();
    }

    async function loadTagihan() {
        if (!['admin', 'pelanggan'].includes(state.user.role)) return;
        const payload = await api('/tagihan');
        state.tagihan = getCollectionItems(payload.data);
        renderTagihan();
    }

    async function loadPembayaran() {
        if (!['admin', 'pelanggan'].includes(state.user.role)) return;
        const payload = await api('/pembayaran');
        state.pembayaran = getCollectionItems(payload.data);
        renderPembayaran();
    }

    async function loadKeluhan() {
        const payload = await api('/keluhan');
        state.keluhan = getCollectionItems(payload.data);
        renderKeluhan();
    }

    async function loadTeknisi() {
        if (state.user.role !== 'admin') return;
        const payload = await api('/teknisi');
        state.teknisi = getCollectionItems(payload.data);
    }

    async function bootstrapMain() {
        hideAlert(globalAlert);
        qs('#today-label').textContent = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
        qs('#user-name').textContent = state.user.name;
        qs('#user-role').textContent = roleLabels[state.user.role] || state.user.role;
        buildNav();
        await Promise.all([loadDashboard(), loadTeknisi(), loadPelanggan(), loadTagihan(), loadPembayaran(), loadKeluhan()]);
        renderPelanggan();
        renderTagihan();
        renderPembayaran();
        renderKeluhan();
        openSection(state.activeSection);
    }

    async function handleLoginSubmit(event) {
        event.preventDefault();
        hideAlert(authAlert);
        const data = Object.fromEntries(new FormData(event.currentTarget).entries());
        try {
            const payload = await api('/login', { method: 'POST', body: JSON.stringify(data) });
            setToken(payload.data.token);
            state.user = payload.data.user;
            authView.classList.add('hidden');
            mainView.classList.remove('hidden');
            await bootstrapMain();
        } catch (error) {
            showAlert(authAlert, 'error', error.message);
        }
    }

    async function handleRegisterSubmit(event) {
        event.preventDefault();
        hideAlert(authAlert);
        const data = Object.fromEntries(new FormData(event.currentTarget).entries());
        try {
            const payload = await api('/register', {
                method: 'POST',
                body: JSON.stringify(data),
            });
            setToken(payload.data.token);
            state.user = payload.data.user;
            authView.classList.add('hidden');
            mainView.classList.remove('hidden');
            await bootstrapMain();
            showAlert(globalAlert, 'success', 'Registrasi berhasil. Akun pelanggan langsung aktif.');
        } catch (error) {
            showAlert(authAlert, 'error', error.message);
        }
    }

    async function restoreSession() {
        if (!state.token) return;
        try {
            const payload = await api('/me');
            state.user = payload.data;
            authView.classList.add('hidden');
            mainView.classList.remove('hidden');
            await bootstrapMain();
        } catch (error) {
            handleLogout(false);
        }
    }

    async function handleLogout(callApi = true) {
        if (callApi && state.token) {
            try {
                await api('/logout', { method: 'POST' });
            } catch (_) {}
        }

        setToken('');
        state.user = null;
        state.dashboard = null;
        state.pelanggan = [];
        state.tagihan = [];
        state.pembayaran = [];
        state.keluhan = [];
        state.teknisi = [];
        authView.classList.remove('hidden');
        mainView.classList.add('hidden');
        openAuthTab('login');
    }

    function openAuthTab(tab) {
        qs('#login-form').classList.toggle('hidden', tab !== 'login');
        qs('#register-form').classList.toggle('hidden', tab !== 'register');
        qs('#tab-login').classList.toggle('active', tab === 'login');
        qs('#tab-register').classList.toggle('active', tab === 'register');
        hideAlert(authAlert);
    }

    qs('#tab-login').addEventListener('click', () => openAuthTab('login'));
    qs('#tab-register').addEventListener('click', () => openAuthTab('register'));
    qs('#login-form').addEventListener('submit', handleLoginSubmit);
    qs('#register-form').addEventListener('submit', handleRegisterSubmit);
    qs('#logout-btn').addEventListener('click', () => handleLogout(true));

    restoreSession();
})();
</script>
</body>
</html>
