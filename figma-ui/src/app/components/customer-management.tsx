import { useState } from 'react';
import { Search, Plus, Edit2, Trash2, Eye, Filter } from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  package: string;
  status: 'active' | 'inactive' | 'suspended';
  joinDate: string;
}

const mockCustomers: Customer[] = [
  {
    id: 'CST001',
    name: 'Andi Wijaya',
    email: 'andi@email.com',
    phone: '081234567890',
    address: 'Jl. Merdeka No. 123, Jakarta',
    package: 'Paket Premium 50 Mbps',
    status: 'active',
    joinDate: '2024-01-15',
  },
  {
    id: 'CST002',
    name: 'Siti Nurhaliza',
    email: 'siti@email.com',
    phone: '081234567891',
    address: 'Jl. Sudirman No. 45, Bandung',
    package: 'Paket Standard 25 Mbps',
    status: 'active',
    joinDate: '2024-02-20',
  },
  {
    id: 'CST003',
    name: 'Budi Hartono',
    email: 'budi@email.com',
    phone: '081234567892',
    address: 'Jl. Gatot Subroto No. 78, Surabaya',
    package: 'Paket Business 100 Mbps',
    status: 'active',
    joinDate: '2024-03-10',
  },
  {
    id: 'CST004',
    name: 'Dewi Sartika',
    email: 'dewi@email.com',
    phone: '081234567893',
    address: 'Jl. Asia Afrika No. 12, Semarang',
    package: 'Paket Premium 50 Mbps',
    status: 'suspended',
    joinDate: '2024-01-25',
  },
  {
    id: 'CST005',
    name: 'Rudi Hermawan',
    email: 'rudi@email.com',
    phone: '081234567894',
    address: 'Jl. Diponegoro No. 56, Yogyakarta',
    package: 'Paket Standard 25 Mbps',
    status: 'inactive',
    joinDate: '2023-12-05',
  },
];

export function CustomerManagement() {
  const [customers] = useState<Customer[]>(mockCustomers);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         customer.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || customer.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: Customer['status']) => {
    const styles = {
      active: 'bg-green-100 text-green-700',
      inactive: 'bg-gray-100 text-gray-700',
      suspended: 'bg-red-100 text-red-700',
    };
    const labels = {
      active: 'Aktif',
      inactive: 'Tidak Aktif',
      suspended: 'Suspended',
    };
    return <span className={`px-2 py-1 rounded-full text-xs ${styles[status]}`}>{labels[status]}</span>;
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex-1 w-full sm:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari pelanggan (nama, email, ID)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-initial">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
            >
              <option value="all">Semua Status</option>
              <option value="active">Aktif</option>
              <option value="inactive">Tidak Aktif</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Pelanggan</span>
          </button>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-600">ID</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600">Nama</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600">Kontak</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600">Paket</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600">Status</th>
                <th className="px-6 py-3 text-left text-xs text-gray-600">Tgl Bergabung</th>
                <th className="px-6 py-3 text-center text-xs text-gray-600">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{customer.id}</td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm text-gray-900">{customer.name}</p>
                      <p className="text-xs text-gray-500">{customer.address}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm text-gray-900">{customer.phone}</p>
                      <p className="text-xs text-gray-500">{customer.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{customer.package}</td>
                  <td className="px-6 py-4">{getStatusBadge(customer.status)}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {new Date(customer.joinDate).toLocaleDateString('id-ID')}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-1 hover:bg-blue-50 rounded text-blue-600" title="Lihat Detail">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1 hover:bg-green-50 rounded text-green-600" title="Edit">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-1 hover:bg-red-50 rounded text-red-600" title="Hapus">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-gray-900 mb-4">Tambah Pelanggan Baru</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Nama Lengkap</label>
                  <input type="text" className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Email</label>
                  <input type="email" className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">No. Telepon</label>
                  <input type="tel" className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Paket Internet</label>
                  <select className="w-full px-3 py-2 border rounded-lg">
                    <option>Paket Standard 25 Mbps</option>
                    <option>Paket Premium 50 Mbps</option>
                    <option>Paket Business 100 Mbps</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Alamat Lengkap</label>
                <textarea className="w-full px-3 py-2 border rounded-lg" rows={3} />
              </div>
              <div className="flex gap-3 justify-end pt-4">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                >
                  Batal
                </button>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Simpan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
