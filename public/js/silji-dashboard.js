(() => {
    const API_BASE = '/api/v1';
    const state = {
        token: localStorage.getItem('token') || '',
        user: null,
        activeSection: 'dashboard',
        dashboard: { stats: {}, chart: [] },
        modules: {
            pelanggan: { items: [], meta: null, links: null, page: 1 },
            tagihan: { items: [], meta: null, links: null, page: 1 },
            pembayaran: { items: [], meta: null, links: null, page: 1 },
            keluhan: { items: [], meta: null, links: null, page: 1 },
            teknisi: { items: [], meta: null, links: null, page: 1 },
        },
    };

    const sections = {
        dashboard: {
            title: 'Dashboard',
            subtitle: 'Ringkasan performa layanan SILJI MyRingNet secara real time.',
        },
        pelanggan: {
            title: 'Pelanggan',
            subtitle: 'Kelola data pelanggan dan paket layanan.',
        },
        tagihan: {
            title: 'Tagihan',
            subtitle: 'Pantau invoice aktif, jatuh tempo, dan pembayaran.',
        },
        pembayaran: {
            title: 'Pembayaran',
            subtitle: 'Catat pembayaran pelanggan dan status konfirmasi.',
        },
        keluhan: {
            title: 'Keluhan',
            subtitle: 'Kelola tiket gangguan, assignment teknisi, dan penyelesaian.',
        },
        teknisi: {
            title: 'Teknisi',
            subtitle: 'Kelola akun teknisi dan monitoring penugasan.',
        },
    };

    const roleLabels = {
        admin: 'Administrator',
        pelanggan: 'Pelanggan',
        teknisi: 'Teknisi',
        manajemen: 'Manajemen',
    };

    const sectionEl = (name) => document.getElementById(`section-${name}`);
    const alertBox = document.getElementById('global-alert');

    function showAlert(type, message) {
        alertBox.className = `mb-6 rounded-2xl border px-4 py-3 text-sm ${type === 'error'
            ? 'border-rose-200 bg-rose-50 text-rose-700'
            : 'border-emerald-200 bg-emerald-50 text-emerald-700'}`;
        alertBox.textContent = message;
        alertBox.classList.remove('hidden');
    }

    function hideAlert() {
        alertBox.classList.add('hidden');
        alertBox.textContent = '';
    }

    function redirectToLogin() {
        localStorage.removeItem('token');
        window.location.replace('/login');
    }

    async function api(path, options = {}) {
        const isFormData = options.body instanceof FormData;
        const headers = {
            'Accept': 'application/json',
            ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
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
            data: {},
        }));

        if (response.status === 401) {
            redirectToLogin();
            throw new Error(payload.message || 'Unauthenticated.');
        }

        if (!response.ok || payload.success === false) {
            throw new Error(payload.message || 'Permintaan gagal.');
        }

        return payload;
    }

    function currency(value) {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0,
        }).format(Number(value || 0));
    }

    function shortDate(value) {
        if (!value) {
            return '-';
        }

        return new Intl.DateTimeFormat('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        }).format(new Date(value));
    }

    function normalizeCollection(data) {
        if (Array.isArray(data)) {
            return { items: data, meta: null, links: null };
        }

        return {
            items: Array.isArray(data?.data) ? data.data : [],
            meta: data?.meta || null,
            links: data?.links || null,
        };
    }

    function statusBadge(status) {
        const tone = {
            aktif: 'bg-emerald-50 text-emerald-700',
            nonaktif: 'bg-slate-100 text-slate-600',
            unpaid: 'bg-amber-50 text-amber-700',
            overdue: 'bg-rose-50 text-rose-700',
            paid: 'bg-emerald-50 text-emerald-700',
            pending: 'bg-sky-50 text-sky-700',
            confirmed: 'bg-emerald-50 text-emerald-700',
            rejected: 'bg-rose-50 text-rose-700',
            open: 'bg-amber-50 text-amber-700',
            proses: 'bg-sky-50 text-sky-700',
            selesai: 'bg-emerald-50 text-emerald-700',
        };

        return `<span class="inline-flex rounded-full px-3 py-1 text-xs font-semibold ${tone[status] || 'bg-slate-100 text-slate-700'}">${status || '-'}</span>`;
    }

    function renderSidebar() {
        const nav = document.getElementById('sidebar-nav');
        const items = [{ key: 'dashboard', label: 'Dashboard' }];

        if (state.user.role === 'admin') {
            items.push(
                { key: 'pelanggan', label: 'Pelanggan' },
                { key: 'tagihan', label: 'Tagihan' },
                { key: 'pembayaran', label: 'Pembayaran' },
                { key: 'keluhan', label: 'Keluhan' },
                { key: 'teknisi', label: 'Teknisi' },
            );
        }

        if (state.user.role === 'pelanggan') {
            items.push(
                { key: 'tagihan', label: 'Tagihan Saya' },
                { key: 'pembayaran', label: 'Pembayaran Saya' },
                { key: 'keluhan', label: 'Keluhan Saya' },
            );
        }

        if (state.user.role === 'teknisi') {
            items.push({ key: 'keluhan', label: 'Tugas Keluhan' });
        }

        nav.innerHTML = items.map((item) => `
            <button
                type="button"
                data-nav="${item.key}"
                class="rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${item.key === state.activeSection ? 'bg-blue-600 text-white' : 'bg-white/5 text-slate-300 hover:bg-white/10'}"
            >
                ${item.label}
            </button>
        `).join('');

        nav.querySelectorAll('[data-nav]').forEach((button) => {
            button.addEventListener('click', () => openSection(button.dataset.nav));
        });
    }

    function openSection(name) {
        state.activeSection = name;

        Object.keys(sections).forEach((key) => {
            sectionEl(key)?.classList.toggle('hidden', key !== name);
        });

        document.getElementById('page-eyebrow').textContent = roleLabels[state.user.role] || state.user.role;
        document.getElementById('page-title').textContent = sections[name].title;
        document.getElementById('page-subtitle').textContent = sections[name].subtitle;
        renderSidebar();
    }

    function renderPagination(moduleName) {
        const module = state.modules[moduleName];
        if (!module.meta) {
            return '';
        }

        return `
            <div class="mt-4 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
                <div>Halaman ${module.meta.current_page} dari ${module.meta.last_page} • Total ${module.meta.total} data</div>
                <div class="flex gap-2">
                    <button type="button" data-page-prev="${moduleName}" class="rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold ${module.meta.current_page <= 1 ? 'cursor-not-allowed opacity-50' : ''}" ${module.meta.current_page <= 1 ? 'disabled' : ''}>Sebelumnya</button>
                    <button type="button" data-page-next="${moduleName}" class="rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold ${module.meta.current_page >= module.meta.last_page ? 'cursor-not-allowed opacity-50' : ''}" ${module.meta.current_page >= module.meta.last_page ? 'disabled' : ''}>Berikutnya</button>
                </div>
            </div>
        `;
    }

    function bindPagination(scope) {
        scope.querySelectorAll('[data-page-prev]').forEach((button) => {
            button.addEventListener('click', () => loadModule(button.dataset.pagePrev, state.modules[button.dataset.pagePrev].meta.current_page - 1));
        });

        scope.querySelectorAll('[data-page-next]').forEach((button) => {
            button.addEventListener('click', () => loadModule(button.dataset.pageNext, state.modules[button.dataset.pageNext].meta.current_page + 1));
        });
    }

    function renderDashboard() {
        const stats = Object.entries(state.dashboard.stats || {});
        const chart = state.dashboard.chart || [];
        const peak = Math.max(...chart.map((item) => Number(item.value || 0)), 1);

        sectionEl('dashboard').innerHTML = `
            <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                ${stats.map(([label, value]) => `
                    <article class="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
                        <p class="text-sm font-medium text-slate-500">${label.replaceAll('_', ' ')}</p>
                        <div class="mt-3 text-3xl font-semibold text-slate-900">${value}</div>
                    </article>
                `).join('')}
            </div>

            <div class="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
                <section class="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <div class="mb-5 flex items-start justify-between gap-4">
                        <div>
                            <h3 class="text-lg font-semibold text-slate-900">Grafik Ringkas</h3>
                            <p class="mt-1 text-sm text-slate-500">Visual sederhana untuk kebutuhan monitoring cepat.</p>
                        </div>
                    </div>
                    <div class="grid gap-4 md:grid-cols-3">
                        ${chart.map((item) => `
                            <div class="rounded-3xl bg-slate-50 p-4">
                                <div class="flex items-end gap-3">
                                    <div class="flex h-40 w-12 items-end rounded-2xl bg-slate-200 p-1">
                                        <div class="w-full rounded-xl bg-gradient-to-t from-blue-600 to-cyan-400" style="height: ${Math.max((Number(item.value || 0) / peak) * 100, 8)}%"></div>
                                    </div>
                                    <div>
                                        <div class="text-sm text-slate-500">${item.label}</div>
                                        <div class="text-2xl font-semibold text-slate-900">${item.value}</div>
                                    </div>
                                </div>
                            </div>
                        `).join('') || '<div class="text-sm text-slate-500">Chart belum tersedia untuk role ini.</div>'}
                    </div>
                </section>

                <section class="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <h3 class="text-lg font-semibold text-slate-900">Status Session</h3>
                    <div class="mt-5 space-y-4 text-sm text-slate-600">
                        <div class="rounded-2xl bg-slate-50 p-4">
                            <div class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">User aktif</div>
                            <div class="mt-2 text-lg font-semibold text-slate-900">${state.user.name}</div>
                            <div class="mt-1">${state.user.email}</div>
                        </div>
                        <div class="rounded-2xl bg-slate-50 p-4">
                            <div class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Role</div>
                            <div class="mt-2">${roleLabels[state.user.role] || state.user.role}</div>
                        </div>
                        <div class="rounded-2xl bg-slate-50 p-4">
                            <div class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Mode API</div>
                            <div class="mt-2">Bearer token aktif dan seluruh data dibaca dari endpoint backend.</div>
                        </div>
                    </div>
                </section>
            </div>
        `;
    }

    function renderPelanggan() {
        if (state.user.role !== 'admin') {
            sectionEl('pelanggan').innerHTML = '';
            return;
        }

        const module = state.modules.pelanggan;

        sectionEl('pelanggan').innerHTML = `
            <section class="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div class="mb-5">
                    <h3 class="text-lg font-semibold text-slate-900">Form Pelanggan</h3>
                    <p class="mt-1 text-sm text-slate-500">Buat atau ubah data pelanggan beserta akun login.</p>
                </div>
                <form id="pelanggan-form" class="grid gap-4 md:grid-cols-2">
                    <input type="hidden" name="id">
                    <label class="grid gap-2 text-sm font-medium text-slate-600">
                        Nama User
                        <input name="name" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" required>
                    </label>
                    <label class="grid gap-2 text-sm font-medium text-slate-600">
                        Email
                        <input name="email" type="email" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" required>
                    </label>
                    <label class="grid gap-2 text-sm font-medium text-slate-600">
                        Password
                        <input name="password" type="password" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500">
                    </label>
                    <label class="grid gap-2 text-sm font-medium text-slate-600">
                        Nama Pelanggan
                        <input name="nama" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" required>
                    </label>
                    <label class="grid gap-2 text-sm font-medium text-slate-600 md:col-span-2">
                        Alamat
                        <textarea name="alamat" class="min-h-28 rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" required></textarea>
                    </label>
                    <label class="grid gap-2 text-sm font-medium text-slate-600">
                        No HP
                        <input name="no_hp" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" required>
                    </label>
                    <label class="grid gap-2 text-sm font-medium text-slate-600">
                        Paket
                        <select name="paket_layanan" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500">
                            <option value="Basic">Basic</option>
                            <option value="Premium">Premium</option>
                        </select>
                    </label>
                    <label class="grid gap-2 text-sm font-medium text-slate-600">
                        Status
                        <select name="status" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500">
                            <option value="aktif">aktif</option>
                            <option value="nonaktif">nonaktif</option>
                        </select>
                    </label>
                    <div class="flex items-end gap-3">
                        <button type="submit" class="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white">Simpan</button>
                        <button id="pelanggan-cancel" type="button" class="hidden rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700">Batal</button>
                    </div>
                </form>
            </section>

            <section class="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div class="overflow-x-auto">
                    <table class="min-w-full text-sm">
                        <thead class="text-left text-xs uppercase tracking-[0.18em] text-slate-400">
                            <tr>
                                <th class="pb-3">Nama</th>
                                <th class="pb-3">Email</th>
                                <th class="pb-3">Paket</th>
                                <th class="pb-3">Status</th>
                                <th class="pb-3">No HP</th>
                                <th class="pb-3">Aksi</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            ${module.items.map((item) => `
                                <tr>
                                    <td class="py-4 font-medium text-slate-900">${item.nama}</td>
                                    <td class="py-4 text-slate-600">${item.user?.email || '-'}</td>
                                    <td class="py-4 text-slate-600">${item.paket_layanan}</td>
                                    <td class="py-4">${statusBadge(item.status)}</td>
                                    <td class="py-4 text-slate-600">${item.no_hp}</td>
                                    <td class="py-4">
                                        <div class="flex gap-2">
                                            <button type="button" data-edit-pelanggan="${item.id}" class="rounded-xl bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700">Edit</button>
                                            <button type="button" data-delete-pelanggan="${item.id}" class="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">Hapus</button>
                                        </div>
                                    </td>
                                </tr>
                            `).join('') || '<tr><td colspan="6" class="py-6 text-center text-slate-500">Belum ada data pelanggan.</td></tr>'}
                        </tbody>
                    </table>
                </div>
                ${renderPagination('pelanggan')}
            </section>
        `;

        bindPagination(sectionEl('pelanggan'));

        const form = document.getElementById('pelanggan-form');
        const cancelButton = document.getElementById('pelanggan-cancel');

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            hideAlert();
            const payload = Object.fromEntries(new FormData(form).entries());
            const id = payload.id;
            delete payload.id;

            if (!payload.password) {
                delete payload.password;
            }

            try {
                await api(id ? `/pelanggan/${id}` : '/pelanggan', {
                    method: id ? 'PUT' : 'POST',
                    body: JSON.stringify(payload),
                });
                form.reset();
                cancelButton.classList.add('hidden');
                await loadModule('pelanggan');
                showAlert('success', 'Data pelanggan berhasil disimpan.');
            } catch (error) {
                showAlert('error', error.message);
            }
        });

        cancelButton.addEventListener('click', () => {
            form.reset();
            form.querySelector('[name="id"]').value = '';
            cancelButton.classList.add('hidden');
        });

        sectionEl('pelanggan').querySelectorAll('[data-edit-pelanggan]').forEach((button) => {
            button.addEventListener('click', () => {
                const item = module.items.find((row) => String(row.id) === button.dataset.editPelanggan);
                if (!item) {
                    return;
                }

                form.querySelector('[name="id"]').value = item.id;
                form.querySelector('[name="name"]').value = item.user?.name || item.nama;
                form.querySelector('[name="email"]').value = item.user?.email || '';
                form.querySelector('[name="password"]').value = '';
                form.querySelector('[name="nama"]').value = item.nama;
                form.querySelector('[name="alamat"]').value = item.alamat;
                form.querySelector('[name="no_hp"]').value = item.no_hp;
                form.querySelector('[name="paket_layanan"]').value = item.paket_layanan;
                form.querySelector('[name="status"]').value = item.status;
                cancelButton.classList.remove('hidden');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });

        sectionEl('pelanggan').querySelectorAll('[data-delete-pelanggan]').forEach((button) => {
            button.addEventListener('click', async () => {
                if (!window.confirm('Hapus pelanggan ini?')) {
                    return;
                }

                try {
                    await api(`/pelanggan/${button.dataset.deletePelanggan}`, { method: 'DELETE' });
                    await loadModule('pelanggan');
                    showAlert('success', 'Pelanggan berhasil dihapus.');
                } catch (error) {
                    showAlert('error', error.message);
                }
            });
        });
    }

    function renderTagihan() {
        const module = state.modules.tagihan;
        const admin = state.user.role === 'admin';
        const pelangganOptions = state.modules.pelanggan.items.map((item) => `<option value="${item.id}">${item.nama}</option>`).join('');

        sectionEl('tagihan').innerHTML = `
            ${admin ? `
                <section class="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <div class="mb-5">
                        <h3 class="text-lg font-semibold text-slate-900">Form Tagihan</h3>
                        <p class="mt-1 text-sm text-slate-500">Buat atau update tagihan pelanggan.</p>
                    </div>
                    <form id="tagihan-form" class="grid gap-4 md:grid-cols-2">
                        <input type="hidden" name="id">
                        <label class="grid gap-2 text-sm font-medium text-slate-600">
                            Pelanggan
                            <select name="id_pelanggan" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" required>
                                <option value="">Pilih pelanggan</option>
                                ${pelangganOptions}
                            </select>
                        </label>
                        <label class="grid gap-2 text-sm font-medium text-slate-600">
                            Jumlah
                            <input name="jumlah" type="number" min="0" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" required>
                        </label>
                        <label class="grid gap-2 text-sm font-medium text-slate-600">
                            Jatuh Tempo
                            <input name="jatuh_tempo" type="date" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" required>
                        </label>
                        <label class="grid gap-2 text-sm font-medium text-slate-600">
                            Status
                            <select name="status_tagihan" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500">
                                <option value="unpaid">unpaid</option>
                                <option value="paid">paid</option>
                                <option value="overdue">overdue</option>
                            </select>
                        </label>
                        <div class="flex items-end gap-3">
                            <button type="submit" class="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white">Simpan</button>
                            <button id="tagihan-cancel" type="button" class="hidden rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700">Batal</button>
                        </div>
                    </form>
                </section>
            ` : ''}

            <section class="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div class="overflow-x-auto">
                    <table class="min-w-full text-sm">
                        <thead class="text-left text-xs uppercase tracking-[0.18em] text-slate-400">
                            <tr>
                                <th class="pb-3">Pelanggan</th>
                                <th class="pb-3">Jumlah</th>
                                <th class="pb-3">Jatuh Tempo</th>
                                <th class="pb-3">Status</th>
                                <th class="pb-3">Periode</th>
                                ${admin ? '<th class="pb-3">Aksi</th>' : ''}
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            ${module.items.map((item) => `
                                <tr>
                                    <td class="py-4 font-medium text-slate-900">${item.pelanggan?.nama || '-'}</td>
                                    <td class="py-4 text-slate-600">${currency(item.jumlah)}</td>
                                    <td class="py-4 text-slate-600">${shortDate(item.jatuh_tempo)}</td>
                                    <td class="py-4">${statusBadge(item.status)}</td>
                                    <td class="py-4 text-slate-600">${shortDate(item.periode_tagihan)}</td>
                                    ${admin ? `<td class="py-4"><button type="button" data-edit-tagihan="${item.id}" class="rounded-xl bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700">Edit</button></td>` : ''}
                                </tr>
                            `).join('') || `<tr><td colspan="${admin ? 6 : 5}" class="py-6 text-center text-slate-500">Belum ada data tagihan.</td></tr>`}
                        </tbody>
                    </table>
                </div>
                ${renderPagination('tagihan')}
            </section>
        `;

        bindPagination(sectionEl('tagihan'));

        if (!admin) {
            return;
        }

        const form = document.getElementById('tagihan-form');
        const cancelButton = document.getElementById('tagihan-cancel');

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            hideAlert();
            const payload = Object.fromEntries(new FormData(form).entries());
            const id = payload.id;
            delete payload.id;

            try {
                await api(id ? `/tagihan/${id}` : '/tagihan', {
                    method: id ? 'PUT' : 'POST',
                    body: JSON.stringify(payload),
                });
                form.reset();
                cancelButton.classList.add('hidden');
                await Promise.all([loadModule('tagihan'), loadDashboardSummary()]);
                showAlert('success', 'Tagihan berhasil disimpan.');
            } catch (error) {
                showAlert('error', error.message);
            }
        });

        cancelButton.addEventListener('click', () => {
            form.reset();
            form.querySelector('[name="id"]').value = '';
            cancelButton.classList.add('hidden');
        });

        sectionEl('tagihan').querySelectorAll('[data-edit-tagihan]').forEach((button) => {
            button.addEventListener('click', () => {
                const item = module.items.find((row) => String(row.id) === button.dataset.editTagihan);
                if (!item) {
                    return;
                }

                form.querySelector('[name="id"]').value = item.id;
                form.querySelector('[name="id_pelanggan"]').value = item.pelanggan?.id || '';
                form.querySelector('[name="jumlah"]').value = item.jumlah;
                form.querySelector('[name="jatuh_tempo"]').value = item.jatuh_tempo;
                form.querySelector('[name="status_tagihan"]').value = item.status;
                cancelButton.classList.remove('hidden');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });
    }

    function renderPembayaran() {
        const module = state.modules.pembayaran;
        const canSubmit = ['admin', 'pelanggan'].includes(state.user.role);
        const confirmOptions = state.user.role === 'admin'
            ? '<option value="confirmed">confirmed</option><option value="pending">pending</option><option value="rejected">rejected</option>'
            : '<option value="pending">pending</option>';
        const tagihanOptions = state.modules.tagihan.items
            .filter((item) => item.status !== 'paid')
            .map((item) => `<option value="${item.id}">${item.pelanggan?.nama || 'Tagihan'} - ${currency(item.jumlah)}</option>`)
            .join('');

        sectionEl('pembayaran').innerHTML = `
            ${canSubmit ? `
                <section class="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <div class="mb-5">
                        <h3 class="text-lg font-semibold text-slate-900">Input Pembayaran</h3>
                        <p class="mt-1 text-sm text-slate-500">Kirim transaksi pembayaran dan bukti bila tersedia.</p>
                    </div>
                    <form id="pembayaran-form" class="grid gap-4 md:grid-cols-2">
                        <label class="grid gap-2 text-sm font-medium text-slate-600">
                            Tagihan
                            <select name="tagihan_id" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" required>
                                <option value="">Pilih tagihan</option>
                                ${tagihanOptions}
                            </select>
                        </label>
                        <label class="grid gap-2 text-sm font-medium text-slate-600">
                            Metode
                            <input name="metode" value="transfer" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" required>
                        </label>
                        <label class="grid gap-2 text-sm font-medium text-slate-600">
                            Tanggal Bayar
                            <input name="tanggal_bayar" type="date" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" required>
                        </label>
                        <label class="grid gap-2 text-sm font-medium text-slate-600">
                            Status Konfirmasi
                            <select name="status_konfirmasi" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500">
                                ${confirmOptions}
                            </select>
                        </label>
                        <label class="grid gap-2 text-sm font-medium text-slate-600 md:col-span-2">
                            Bukti Bayar
                            <input name="bukti_bayar" type="file" class="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3" accept=".jpg,.jpeg,.png,.pdf">
                        </label>
                        <div class="md:col-span-2">
                            <button type="submit" class="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white">Simpan Pembayaran</button>
                        </div>
                    </form>
                </section>
            ` : ''}

            <section class="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div class="overflow-x-auto">
                    <table class="min-w-full text-sm">
                        <thead class="text-left text-xs uppercase tracking-[0.18em] text-slate-400">
                            <tr>
                                <th class="pb-3">Pelanggan</th>
                                <th class="pb-3">Metode</th>
                                <th class="pb-3">Tanggal</th>
                                <th class="pb-3">Status</th>
                                <th class="pb-3">Tagihan</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            ${module.items.map((item) => `
                                <tr>
                                    <td class="py-4 font-medium text-slate-900">${item.tagihan?.pelanggan?.nama || '-'}</td>
                                    <td class="py-4 text-slate-600">${item.metode}</td>
                                    <td class="py-4 text-slate-600">${shortDate(item.tanggal_bayar)}</td>
                                    <td class="py-4">${statusBadge(item.status_konfirmasi)}</td>
                                    <td class="py-4 text-slate-600">${currency(item.tagihan?.jumlah || 0)}</td>
                                </tr>
                            `).join('') || '<tr><td colspan="5" class="py-6 text-center text-slate-500">Belum ada data pembayaran.</td></tr>'}
                        </tbody>
                    </table>
                </div>
                ${renderPagination('pembayaran')}
            </section>
        `;

        bindPagination(sectionEl('pembayaran'));

        document.getElementById('pembayaran-form')?.addEventListener('submit', async (event) => {
            event.preventDefault();
            hideAlert();

            const formData = new FormData(event.currentTarget);

            try {
                await api('/pembayaran', {
                    method: 'POST',
                    body: formData,
                });
                event.currentTarget.reset();
                await Promise.all([loadModule('pembayaran'), loadModule('tagihan'), loadDashboardSummary()]);
                showAlert('success', 'Pembayaran berhasil disimpan.');
            } catch (error) {
                showAlert('error', error.message);
            }
        });
    }

    function renderKeluhan() {
        const module = state.modules.keluhan;
        const admin = state.user.role === 'admin';
        const pelanggan = state.user.role === 'pelanggan';
        const teknisi = state.user.role === 'teknisi';

        sectionEl('keluhan').innerHTML = `
            ${pelanggan ? `
                <section class="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <div class="mb-5">
                        <h3 class="text-lg font-semibold text-slate-900">Buat Keluhan</h3>
                        <p class="mt-1 text-sm text-slate-500">Laporkan gangguan layanan agar diproses admin dan teknisi.</p>
                    </div>
                    <form id="keluhan-create-form" class="grid gap-4">
                        <label class="grid gap-2 text-sm font-medium text-slate-600">
                            Judul
                            <input name="judul" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" required>
                        </label>
                        <label class="grid gap-2 text-sm font-medium text-slate-600">
                            Deskripsi
                            <textarea name="deskripsi" class="min-h-28 rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" required></textarea>
                        </label>
                        <div>
                            <button type="submit" class="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white">Kirim Keluhan</button>
                        </div>
                    </form>
                </section>
            ` : ''}

            ${(admin || teknisi) ? `
                <section class="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                    <div class="mb-5">
                        <h3 class="text-lg font-semibold text-slate-900">Update Keluhan</h3>
                        <p class="mt-1 text-sm text-slate-500">${admin ? 'Admin dapat assign teknisi dan ubah status.' : 'Teknisi dapat mengunggah hasil pekerjaan dan memperbarui status.'}</p>
                    </div>
                    <form id="keluhan-update-form" class="grid gap-4 md:grid-cols-2">
                        <label class="grid gap-2 text-sm font-medium text-slate-600">
                            Keluhan
                            <select name="id" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" required>
                                <option value="">Pilih keluhan</option>
                                ${module.items.map((item) => `<option value="${item.id}">#${item.id} - ${item.judul}</option>`).join('')}
                            </select>
                        </label>
                        ${admin ? `
                            <label class="grid gap-2 text-sm font-medium text-slate-600">
                                Teknisi
                                <select name="teknisi_id" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500">
                                    <option value="">Belum ditugaskan</option>
                                    ${state.modules.teknisi.items.map((item) => `<option value="${item.id}">${item.name}</option>`).join('')}
                                </select>
                            </label>
                        ` : ''}
                        <label class="grid gap-2 text-sm font-medium text-slate-600">
                            Status
                            <select name="status" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500">
                                <option value="open">open</option>
                                <option value="proses">proses</option>
                                <option value="selesai">selesai</option>
                            </select>
                        </label>
                        ${teknisi ? `
                            <label class="grid gap-2 text-sm font-medium text-slate-600">
                                Hasil Pekerjaan
                                <input name="hasil_pekerjaan" type="file" class="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3" accept=".jpg,.jpeg,.png,.pdf">
                            </label>
                            <label class="grid gap-2 text-sm font-medium text-slate-600 md:col-span-2">
                                Catatan Penyelesaian
                                <textarea name="catatan_penyelesaian" class="min-h-28 rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"></textarea>
                            </label>
                        ` : ''}
                        <div class="md:col-span-2">
                            <button type="submit" class="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white">Update Keluhan</button>
                        </div>
                    </form>
                </section>
            ` : ''}

            <section class="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div class="overflow-x-auto">
                    <table class="min-w-full text-sm">
                        <thead class="text-left text-xs uppercase tracking-[0.18em] text-slate-400">
                            <tr>
                                <th class="pb-3">ID</th>
                                <th class="pb-3">Pelanggan</th>
                                <th class="pb-3">Judul</th>
                                <th class="pb-3">Status</th>
                                <th class="pb-3">Teknisi</th>
                                <th class="pb-3">Catatan</th>
                                <th class="pb-3">Hasil</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            ${module.items.map((item) => `
                                <tr>
                                    <td class="py-4 font-medium text-slate-900">#${item.id}</td>
                                    <td class="py-4 text-slate-600">${item.pelanggan?.nama || '-'}</td>
                                    <td class="py-4 text-slate-600">${item.judul}</td>
                                    <td class="py-4">${statusBadge(item.status)}</td>
                                    <td class="py-4 text-slate-600">${item.teknisi?.name || '-'}</td>
                                    <td class="py-4 text-slate-600">${item.catatan_penyelesaian || '-'}</td>
                                    <td class="py-4 text-slate-600">${item.hasil_pekerjaan ? `<a href="/storage/${item.hasil_pekerjaan}" target="_blank" class="font-semibold text-blue-600">Lihat file</a>` : '-'}</td>
                                </tr>
                            `).join('') || '<tr><td colspan="7" class="py-6 text-center text-slate-500">Belum ada data keluhan.</td></tr>'}
                        </tbody>
                    </table>
                </div>
                ${renderPagination('keluhan')}
            </section>
        `;

        bindPagination(sectionEl('keluhan'));

        document.getElementById('keluhan-create-form')?.addEventListener('submit', async (event) => {
            event.preventDefault();
            hideAlert();
            const payload = Object.fromEntries(new FormData(event.currentTarget).entries());

            try {
                await api('/keluhan', {
                    method: 'POST',
                    body: JSON.stringify(payload),
                });
                event.currentTarget.reset();
                await Promise.all([loadModule('keluhan'), loadDashboardSummary()]);
                showAlert('success', 'Keluhan berhasil dibuat.');
            } catch (error) {
                showAlert('error', error.message);
            }
        });

        document.getElementById('keluhan-update-form')?.addEventListener('submit', async (event) => {
            event.preventDefault();
            hideAlert();
            const form = event.currentTarget;
            const formData = new FormData(form);
            const id = formData.get('id');
            formData.delete('id');

            if (!admin) {
                formData.delete('teknisi_id');
            }

            if (!formData.get('teknisi_id')) {
                formData.delete('teknisi_id');
            }

            const hasFile = formData.get('hasil_pekerjaan') instanceof File && formData.get('hasil_pekerjaan').size > 0;

            try {
                if (hasFile) {
                    formData.append('_method', 'PUT');
                    await api(`/keluhan/${id}`, {
                        method: 'POST',
                        body: formData,
                    });
                } else {
                    const payload = Object.fromEntries(formData.entries());
                    delete payload.hasil_pekerjaan;
                    await api(`/keluhan/${id}`, {
                        method: 'PUT',
                        body: JSON.stringify(payload),
                    });
                }

                await Promise.all([loadModule('keluhan'), loadDashboardSummary()]);
                showAlert('success', 'Keluhan berhasil diperbarui.');
            } catch (error) {
                showAlert('error', error.message);
            }
        });
    }

    function renderTeknisi() {
        if (state.user.role !== 'admin') {
            sectionEl('teknisi').innerHTML = '';
            return;
        }

        const module = state.modules.teknisi;

        sectionEl('teknisi').innerHTML = `
            <section class="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div class="mb-5">
                    <h3 class="text-lg font-semibold text-slate-900">Form Teknisi</h3>
                    <p class="mt-1 text-sm text-slate-500">Kelola akun teknisi yang menerima penugasan keluhan.</p>
                </div>
                <form id="teknisi-form" class="grid gap-4 md:grid-cols-2">
                    <input type="hidden" name="id">
                    <label class="grid gap-2 text-sm font-medium text-slate-600">
                        Nama
                        <input name="name" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" required>
                    </label>
                    <label class="grid gap-2 text-sm font-medium text-slate-600">
                        Email
                        <input name="email" type="email" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" required>
                    </label>
                    <label class="grid gap-2 text-sm font-medium text-slate-600">
                        Password
                        <input name="password" type="password" class="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500">
                    </label>
                    <div class="flex items-end gap-3">
                        <button type="submit" class="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white">Simpan</button>
                        <button id="teknisi-cancel" type="button" class="hidden rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700">Batal</button>
                    </div>
                </form>
            </section>

            <section class="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div class="overflow-x-auto">
                    <table class="min-w-full text-sm">
                        <thead class="text-left text-xs uppercase tracking-[0.18em] text-slate-400">
                            <tr>
                                <th class="pb-3">Nama</th>
                                <th class="pb-3">Email</th>
                                <th class="pb-3">Role</th>
                                <th class="pb-3">Aksi</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            ${module.items.map((item) => `
                                <tr>
                                    <td class="py-4 font-medium text-slate-900">${item.name}</td>
                                    <td class="py-4 text-slate-600">${item.email}</td>
                                    <td class="py-4">${statusBadge(item.role)}</td>
                                    <td class="py-4">
                                        <div class="flex gap-2">
                                            <button type="button" data-edit-teknisi="${item.id}" class="rounded-xl bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700">Edit</button>
                                            <button type="button" data-delete-teknisi="${item.id}" class="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">Hapus</button>
                                        </div>
                                    </td>
                                </tr>
                            `).join('') || '<tr><td colspan="4" class="py-6 text-center text-slate-500">Belum ada data teknisi.</td></tr>'}
                        </tbody>
                    </table>
                </div>
                ${renderPagination('teknisi')}
            </section>
        `;

        bindPagination(sectionEl('teknisi'));

        const form = document.getElementById('teknisi-form');
        const cancelButton = document.getElementById('teknisi-cancel');

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            hideAlert();
            const payload = Object.fromEntries(new FormData(form).entries());
            const id = payload.id;
            delete payload.id;

            if (!payload.password) {
                delete payload.password;
            }

            try {
                await api(id ? `/teknisi/${id}` : '/teknisi', {
                    method: id ? 'PUT' : 'POST',
                    body: JSON.stringify(payload),
                });
                form.reset();
                cancelButton.classList.add('hidden');
                await Promise.all([loadModule('teknisi'), loadDashboardSummary()]);
                showAlert('success', 'Data teknisi berhasil disimpan.');
            } catch (error) {
                showAlert('error', error.message);
            }
        });

        cancelButton.addEventListener('click', () => {
            form.reset();
            form.querySelector('[name="id"]').value = '';
            cancelButton.classList.add('hidden');
        });

        sectionEl('teknisi').querySelectorAll('[data-edit-teknisi]').forEach((button) => {
            button.addEventListener('click', () => {
                const item = module.items.find((row) => String(row.id) === button.dataset.editTeknisi);
                if (!item) {
                    return;
                }

                form.querySelector('[name="id"]').value = item.id;
                form.querySelector('[name="name"]').value = item.name;
                form.querySelector('[name="email"]').value = item.email;
                form.querySelector('[name="password"]').value = '';
                cancelButton.classList.remove('hidden');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });

        sectionEl('teknisi').querySelectorAll('[data-delete-teknisi]').forEach((button) => {
            button.addEventListener('click', async () => {
                if (!window.confirm('Hapus teknisi ini?')) {
                    return;
                }

                try {
                    await api(`/teknisi/${button.dataset.deleteTeknisi}`, { method: 'DELETE' });
                    await Promise.all([loadModule('teknisi'), loadDashboardSummary()]);
                    showAlert('success', 'Teknisi berhasil dihapus.');
                } catch (error) {
                    showAlert('error', error.message);
                }
            });
        });
    }

    async function loadDashboardSummary() {
        const payload = await api('/dashboard');
        state.dashboard = payload.data || { stats: {}, chart: [] };
        renderDashboard();
    }

    async function loadModule(moduleName, page = 1) {
        const paths = {
            pelanggan: '/pelanggan',
            tagihan: '/tagihan',
            pembayaran: '/pembayaran',
            keluhan: '/keluhan',
            teknisi: '/teknisi',
        };

        if (!paths[moduleName]) {
            return;
        }

        const access = {
            pelanggan: ['admin'],
            tagihan: ['admin', 'pelanggan'],
            pembayaran: ['admin', 'pelanggan'],
            keluhan: ['admin', 'pelanggan', 'teknisi'],
            teknisi: ['admin'],
        };

        if (!access[moduleName].includes(state.user.role)) {
            return;
        }

        const payload = await api(`${paths[moduleName]}?page=${page}`);
        state.modules[moduleName] = {
            ...normalizeCollection(payload.data),
            page,
        };

        if (moduleName === 'pelanggan') {
            renderPelanggan();
            if (state.user.role === 'admin') {
                renderTagihan();
            }
        }
        if (moduleName === 'tagihan') {
            renderTagihan();
            if (['admin', 'pelanggan'].includes(state.user.role)) {
                renderPembayaran();
            }
        }
        if (moduleName === 'pembayaran') {
            renderPembayaran();
        }
        if (moduleName === 'keluhan') {
            renderKeluhan();
        }
        if (moduleName === 'teknisi') {
            renderTeknisi();
            if (state.user.role === 'admin') {
                renderKeluhan();
            }
        }
    }

    async function bootstrap() {
        if (!state.token) {
            redirectToLogin();
            return;
        }

        document.getElementById('today-label').textContent = new Intl.DateTimeFormat('id-ID', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        }).format(new Date());

        try {
            const me = await api('/me');
            state.user = me.data;

            document.getElementById('sidebar-user-name').textContent = state.user.name;
            document.getElementById('sidebar-user-role').textContent = roleLabels[state.user.role] || state.user.role;

            await loadDashboardSummary();
            renderSidebar();
            await Promise.all([
                loadModule('pelanggan'),
                loadModule('tagihan'),
                loadModule('pembayaran'),
                loadModule('teknisi'),
                loadModule('keluhan'),
            ]);
            openSection('dashboard');
        } catch (error) {
            redirectToLogin();
        }
    }

    document.getElementById('logout-btn')?.addEventListener('click', async () => {
        try {
            await api('/logout', { method: 'POST' });
        } catch (_) {
        } finally {
            redirectToLogin();
        }
    });

    bootstrap();
})();
