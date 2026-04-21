import { useState } from 'react';
import { Search, Download, Send, CheckCircle, XCircle, Clock } from 'lucide-react';

interface Bill {
  id: string;
  customerId: string;
  customerName: string;
  package: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'unpaid' | 'overdue';
  paidDate?: string;
}

const mockBills: Bill[] = [
  {
    id: 'INV-2024-001',
    customerId: 'CST001',
    customerName: 'Andi Wijaya',
    package: 'Paket Premium 50 Mbps',
    amount: 350000,
    dueDate: '2024-12-05',
    status: 'paid',
    paidDate: '2024-12-03',
  },
  {
    id: 'INV-2024-002',
    customerId: 'CST002',
    customerName: 'Siti Nurhaliza',
    package: 'Paket Standard 25 Mbps',
    amount: 200000,
    dueDate: '2024-12-05',
    status: 'unpaid',
  },
  {
    id: 'INV-2024-003',
    customerId: 'CST003',
    customerName: 'Budi Hartono',
    package: 'Paket Business 100 Mbps',
    amount: 750000,
    dueDate: '2024-11-28',
    status: 'overdue',
  },
  {
    id: 'INV-2024-004',
    customerId: 'CST004',
    customerName: 'Dewi Sartika',
    package: 'Paket Premium 50 Mbps',
    amount: 350000,
    dueDate: '2024-12-05',
    status: 'unpaid',
  },
  {
    id: 'INV-2024-005',
    customerId: 'CST005',
    customerName: 'Rudi Hermawan',
    package: 'Paket Standard 25 Mbps',
    amount: 200000,
    dueDate: '2024-12-05',
    status: 'paid',
    paidDate: '2024-12-01',
  },
];

export function BillingManagement() {
  const [bills] = useState<Bill[]>(mockBills);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredBills = bills.filter(bill => {
    const matchesSearch = bill.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         bill.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || bill.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    paid: bills.filter(b => b.status === 'paid').length,
    unpaid: bills.filter(b => b.status === 'unpaid').length,
    overdue: bills.filter(b => b.status === 'overdue').length,
    totalRevenue: bills.filter(b => b.status === 'paid').reduce((sum, b) => sum + b.amount, 0),
  };

  const getStatusBadge = (status: Bill['status']) => {
    const config = {
      paid: { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle, label: 'Lunas' },
      unpaid: { bg: 'bg-yellow-100', text: 'text-yellow-700', icon: Clock, label: 'Belum Bayar' },
      overdue: { bg: 'bg-red-100', text: 'text-red-700', icon: XCircle, label: 'Terlambat' },
    };
    const { bg, text, icon: Icon, label } = config[status];
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${bg} ${text}`}>
        <Icon className="w-3 h-3" />
        {label}
      </span>
    );
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Total Pendapatan</p>
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
          <h3 className="text-gray-900">{formatCurrency(stats.totalRevenue)}</h3>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Lunas</p>
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
          <h3 className="text-gray-900">{stats.paid} tagihan</h3>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Belum Bayar</p>
            <Clock className="w-5 h-5 text-yellow-500" />
          </div>
          <h3 className="text-gray-900">{stats.unpaid} tagihan</h3>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Terlambat</p>
            <XCircle className="w-5 h-5 text-red-500" />
          </div>
          <h3 className="text-gray-900">{stats.overdue} tagihan</h3>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari tagihan (nama pelanggan, ID invoice)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="flex gap-3">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="all">Semua Status</option>
            <option value="paid">Lunas</option>
            <option value="unpaid">Belum Bayar</option>
            <option value="overdue">Terlambat</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      {/* Bills Table */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-600">ID Invoice</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600">Pelanggan</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600">Paket</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600">Jumlah</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600">Jatuh Tempo</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600">Status</th>
                <th className="px-6 py-3 text-center text-xs text-gray-600">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredBills.map((bill) => (
                <tr key={bill.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{bill.id}</td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm text-gray-900">{bill.customerName}</p>
                      <p className="text-xs text-gray-500">{bill.customerId}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{bill.package}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{formatCurrency(bill.amount)}</td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm text-gray-900">
                        {new Date(bill.dueDate).toLocaleDateString('id-ID')}
                      </p>
                      {bill.paidDate && (
                        <p className="text-xs text-gray-500">
                          Dibayar: {new Date(bill.paidDate).toLocaleDateString('id-ID')}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">{getStatusBadge(bill.status)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-1 hover:bg-blue-50 rounded text-blue-600" title="Download Invoice">
                        <Download className="w-4 h-4" />
                      </button>
                      {bill.status !== 'paid' && (
                        <button className="p-1 hover:bg-green-50 rounded text-green-600" title="Kirim Reminder">
                          <Send className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
