import { useState } from 'react';
import { 
  Home, 
  CreditCard, 
  MessageSquare, 
  Package,
  LogOut, 
  Menu, 
  X, 
  Wifi,
  Download,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import type { User } from '../App';

interface CustomerDashboardProps {
  user: User;
  onLogout: () => void;
}

type MenuItem = 'home' | 'package' | 'billing' | 'complaints';

export function CustomerDashboard({ user, onLogout }: CustomerDashboardProps) {
  const [activeMenu, setActiveMenu] = useState<MenuItem>('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showComplaintModal, setShowComplaintModal] = useState(false);

  const menuItems = [
    { id: 'home' as MenuItem, label: 'Beranda', icon: Home },
    { id: 'package' as MenuItem, label: 'Paket Saya', icon: Package },
    { id: 'billing' as MenuItem, label: 'Tagihan & Pembayaran', icon: CreditCard },
    { id: 'complaints' as MenuItem, label: 'Keluhan Saya', icon: MessageSquare },
  ];

  // Mock data untuk pelanggan spesifik
  const customerData = {
    id: 'CST001',
    package: 'Paket Premium 50 Mbps',
    status: 'active',
    monthlyFee: 350000,
    dueDate: '2024-12-05',
    address: 'Jl. Merdeka No. 123, Jakarta',
    installDate: '2024-01-15',
  };

  const bills = [
    { id: 'INV-2024-011', month: 'November 2024', amount: 350000, status: 'paid', paidDate: '2024-11-03' },
    { id: 'INV-2024-010', month: 'Oktober 2024', amount: 350000, status: 'paid', paidDate: '2024-10-02' },
    { id: 'INV-2024-009', month: 'September 2024', amount: 350000, status: 'paid', paidDate: '2024-09-04' },
    { id: 'INV-2024-008', month: 'Agustus 2024', amount: 350000, status: 'paid', paidDate: '2024-08-01' },
  ];

  const complaints = [
    { 
      id: 'KLH001', 
      issue: 'Internet lambat', 
      description: 'Internet sangat lambat sejak kemarin malam',
      status: 'pending', 
      createdAt: '2024-11-30T08:30:00',
    },
    { 
      id: 'KLH012', 
      issue: 'Gangguan koneksi', 
      description: 'Internet putus-putus saat hujan',
      status: 'resolved', 
      createdAt: '2024-11-25T14:20:00',
      resolvedAt: '2024-11-26T10:00:00',
    },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    const config: Record<string, { bg: string; text: string; label: string }> = {
      active: { bg: 'bg-green-100', text: 'text-green-700', label: 'Aktif' },
      paid: { bg: 'bg-green-100', text: 'text-green-700', label: 'Lunas' },
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Pending' },
      resolved: { bg: 'bg-green-100', text: 'text-green-700', label: 'Selesai' },
    };
    const { bg, text, label } = config[status] || { bg: 'bg-gray-100', text: 'text-gray-700', label: status };
    return <span className={`px-2 py-1 rounded-full text-xs ${bg} ${text}`}>{label}</span>;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r transform transition-transform lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Wifi className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-blue-900">SILJI</h2>
              <p className="text-xs text-gray-500">Portal Pelanggan</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <nav className="p-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveMenu(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                activeMenu === item.id
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
          <div className="flex items-center gap-3 mb-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm truncate">{user.name}</p>
              <p className="text-xs text-gray-500">{customerData.id}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-red-700 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Top Bar */}
        <header className="bg-white border-b px-6 py-4 sticky top-0 z-40">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
                <Menu className="w-6 h-6 text-gray-700" />
              </button>
              <h1 className="text-gray-900">
                {menuItems.find(item => item.id === activeMenu)?.label || 'Dashboard'}
              </h1>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="p-6">
          {activeMenu === 'home' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-blue-100 mb-1">Selamat datang,</p>
                    <h2 className="text-white">{user.name}</h2>
                    <p className="text-blue-100 text-sm mt-1">ID: {customerData.id}</p>
                  </div>
                  {getStatusBadge(customerData.status)}
                </div>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div>
                    <p className="text-blue-100 text-sm">Paket Aktif</p>
                    <p className="text-white">{customerData.package}</p>
                  </div>
                  <div>
                    <p className="text-blue-100 text-sm">Tagihan Bulanan</p>
                    <p className="text-white">{formatCurrency(customerData.monthlyFee)}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-6 shadow-sm border">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Tagihan Berikutnya</p>
                    <Clock className="w-5 h-5 text-blue-500" />
                  </div>
                  <h3 className="text-gray-900 mb-1">{formatCurrency(customerData.monthlyFee)}</h3>
                  <p className="text-xs text-gray-500">
                    Jatuh tempo: {new Date(customerData.dueDate).toLocaleDateString('id-ID')}
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-sm border">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Status Keluhan</p>
                    <AlertCircle className="w-5 h-5 text-yellow-500" />
                  </div>
                  <h3 className="text-gray-900 mb-1">
                    {complaints.filter(c => c.status === 'pending').length}
                  </h3>
                  <p className="text-xs text-gray-500">Keluhan pending</p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-sm border">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Lama Berlangganan</p>
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  </div>
                  <h3 className="text-gray-900 mb-1">10 bulan</h3>
                  <p className="text-xs text-gray-500">
                    Sejak {new Date(customerData.installDate).toLocaleDateString('id-ID')}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeMenu === 'package' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border">
                <h3 className="text-gray-900 mb-6">Detail Paket Internet</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm text-gray-600">Nama Paket</label>
                    <p className="text-gray-900 mt-1">{customerData.package}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Biaya Bulanan</label>
                    <p className="text-gray-900 mt-1">{formatCurrency(customerData.monthlyFee)}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Status</label>
                    <div className="mt-1">{getStatusBadge(customerData.status)}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Tanggal Instalasi</label>
                    <p className="text-gray-900 mt-1">
                      {new Date(customerData.installDate).toLocaleDateString('id-ID')}
                    </p>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-sm text-gray-600">Alamat Instalasi</label>
                    <p className="text-gray-900 mt-1">{customerData.address}</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                <h4 className="text-blue-900 mb-2">Fitur Paket Premium 50 Mbps</h4>
                <ul className="space-y-2 text-sm text-blue-800">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Kecepatan download hingga 50 Mbps
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Unlimited kuota internet
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Support 24/7
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Gratis perawatan berkala
                  </li>
                </ul>
              </div>
            </div>
          )}

          {activeMenu === 'billing' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-gray-900">Riwayat Pembayaran</h3>
                <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>

              <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs text-gray-600">ID Invoice</th>
                        <th className="px-6 py-3 text-left text-xs text-gray-600">Periode</th>
                        <th className="px-6 py-3 text-left text-xs text-gray-600">Jumlah</th>
                        <th className="px-6 py-3 text-left text-xs text-gray-600">Status</th>
                        <th className="px-6 py-3 text-left text-xs text-gray-600">Tanggal Bayar</th>
                        <th className="px-6 py-3 text-center text-xs text-gray-600">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {bills.map((bill) => (
                        <tr key={bill.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm text-gray-900">{bill.id}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">{bill.month}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">
                            {formatCurrency(bill.amount)}
                          </td>
                          <td className="px-6 py-4">{getStatusBadge(bill.status)}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">
                            {new Date(bill.paidDate).toLocaleDateString('id-ID')}
                          </td>
                          <td className="px-6 py-4 text-center">
                            <button className="text-blue-600 hover:underline text-sm">
                              Download
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeMenu === 'complaints' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-gray-900">Keluhan Saya</h3>
                <button
                  onClick={() => setShowComplaintModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <Plus className="w-4 h-4" />
                  Buat Keluhan Baru
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {complaints.map((complaint) => (
                  <div key={complaint.id} className="bg-white rounded-xl p-6 shadow-sm border">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-gray-900 mb-1">{complaint.issue}</h4>
                        <p className="text-sm text-gray-600">{complaint.id}</p>
                      </div>
                      {getStatusBadge(complaint.status)}
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{complaint.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Dibuat: {new Date(complaint.createdAt).toLocaleString('id-ID')}</span>
                      {complaint.resolvedAt && (
                        <span className="text-green-600">
                          Selesai: {new Date(complaint.resolvedAt).toLocaleString('id-ID')}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Create Complaint Modal */}
      {showComplaintModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-lg w-full">
            <h3 className="text-gray-900 mb-6">Buat Keluhan Baru</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Jenis Masalah</label>
                <select className="w-full px-3 py-2 border rounded-lg">
                  <option>Internet lambat</option>
                  <option>Tidak bisa konek</option>
                  <option>Gangguan berulang</option>
                  <option>Masalah perangkat</option>
                  <option>Lainnya</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Deskripsi Masalah</label>
                <textarea
                  className="w-full px-3 py-2 border rounded-lg"
                  rows={4}
                  placeholder="Jelaskan masalah yang Anda alami..."
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowComplaintModal(false)}
                  className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50"
                >
                  Batal
                </button>
                <button
                  onClick={() => {
                    alert('Keluhan berhasil dibuat!');
                    setShowComplaintModal(false);
                  }}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Kirim Keluhan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
