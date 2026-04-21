import { useState } from 'react';
import { Search, Filter, MessageSquare, Clock, CheckCircle2, User, MapPin } from 'lucide-react';

interface Complaint {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  issue: string;
  description: string;
  status: 'pending' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  assignedTo?: string;
  resolvedAt?: string;
}

const mockComplaints: Complaint[] = [
  {
    id: 'KLH001',
    customerId: 'CST001',
    customerName: 'Andi Wijaya',
    customerPhone: '081234567890',
    customerAddress: 'Jl. Merdeka No. 123, Jakarta',
    issue: 'Internet lambat',
    description: 'Internet sangat lambat sejak kemarin malam, sudah restart modem tetap sama',
    status: 'pending',
    priority: 'high',
    createdAt: '2024-11-30T08:30:00',
  },
  {
    id: 'KLH002',
    customerId: 'CST002',
    customerName: 'Siti Nurhaliza',
    customerPhone: '081234567891',
    customerAddress: 'Jl. Sudirman No. 45, Bandung',
    issue: 'Tidak bisa konek',
    description: 'Internet mati total, lampu modem merah semua',
    status: 'in_progress',
    priority: 'high',
    createdAt: '2024-11-30T07:15:00',
    assignedTo: 'Budi Santoso',
  },
  {
    id: 'KLH003',
    customerId: 'CST003',
    customerName: 'Budi Hartono',
    customerPhone: '081234567892',
    customerAddress: 'Jl. Gatot Subroto No. 78, Surabaya',
    issue: 'Gangguan berulang',
    description: 'Internet sering putus-putus setiap sore',
    status: 'resolved',
    priority: 'medium',
    createdAt: '2024-11-29T14:20:00',
    assignedTo: 'Rudi Hermawan',
    resolvedAt: '2024-11-30T10:00:00',
  },
];

interface ComplaintManagementProps {
  userRole: 'admin' | 'technician';
  userId?: string;
}

export function ComplaintManagement({ userRole }: ComplaintManagementProps) {
  const [complaints] = useState<Complaint[]>(mockComplaints);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);

  const filteredComplaints = complaints.filter(complaint => {
    const matchesSearch = complaint.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         complaint.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         complaint.issue.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || complaint.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    pending: complaints.filter(c => c.status === 'pending').length,
    in_progress: complaints.filter(c => c.status === 'in_progress').length,
    resolved: complaints.filter(c => c.status === 'resolved').length,
    total: complaints.length,
  };

  const getStatusBadge = (status: Complaint['status']) => {
    const config = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Pending' },
      in_progress: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Dikerjakan' },
      resolved: { bg: 'bg-green-100', text: 'text-green-700', label: 'Selesai' },
      closed: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Ditutup' },
    };
    const { bg, text, label } = config[status];
    return <span className={`px-2 py-1 rounded-full text-xs ${bg} ${text}`}>{label}</span>;
  };

  const getPriorityBadge = (priority: Complaint['priority']) => {
    const config = {
      low: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Rendah' },
      medium: { bg: 'bg-orange-100', text: 'text-orange-700', label: 'Sedang' },
      high: { bg: 'bg-red-100', text: 'text-red-700', label: 'Tinggi' },
    };
    const { bg, text, label } = config[priority];
    return <span className={`px-2 py-1 rounded-full text-xs ${bg} ${text}`}>{label}</span>;
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Total Keluhan</p>
            <MessageSquare className="w-5 h-5 text-blue-500" />
          </div>
          <h3 className="text-gray-900">{stats.total}</h3>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Pending</p>
            <Clock className="w-5 h-5 text-yellow-500" />
          </div>
          <h3 className="text-gray-900">{stats.pending}</h3>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Dikerjakan</p>
            <User className="w-5 h-5 text-blue-500" />
          </div>
          <h3 className="text-gray-900">{stats.in_progress}</h3>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Selesai</p>
            <CheckCircle2 className="w-5 h-5 text-green-500" />
          </div>
          <h3 className="text-gray-900">{stats.resolved}</h3>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari keluhan (ID, nama pelanggan, masalah)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
          >
            <option value="all">Semua Status</option>
            <option value="pending">Pending</option>
            <option value="in_progress">Dikerjakan</option>
            <option value="resolved">Selesai</option>
            <option value="closed">Ditutup</option>
          </select>
        </div>
      </div>

      {/* Complaints Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredComplaints.map((complaint) => (
          <div
            key={complaint.id}
            className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => setSelectedComplaint(complaint)}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="text-gray-900 mb-1">{complaint.issue}</h4>
                <p className="text-sm text-gray-600">{complaint.id}</p>
              </div>
              <div className="flex gap-2">
                {getPriorityBadge(complaint.priority)}
                {getStatusBadge(complaint.status)}
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-gray-900">{complaint.customerName}</span>
                <span className="text-gray-500">({complaint.customerId})</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span>{complaint.customerAddress}</span>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{complaint.description}</p>

            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>{new Date(complaint.createdAt).toLocaleString('id-ID')}</span>
              {complaint.assignedTo && (
                <span className="text-blue-600">Teknisi: {complaint.assignedTo}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-gray-900 mb-2">{selectedComplaint.issue}</h3>
                <p className="text-sm text-gray-600">{selectedComplaint.id}</p>
              </div>
              <button
                onClick={() => setSelectedComplaint(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex gap-2">
                {getPriorityBadge(selectedComplaint.priority)}
                {getStatusBadge(selectedComplaint.status)}
              </div>

              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <h4 className="text-sm text-gray-900">Informasi Pelanggan</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Nama:</span>
                    <span className="text-gray-900">{selectedComplaint.customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">ID:</span>
                    <span className="text-gray-900">{selectedComplaint.customerId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Telepon:</span>
                    <span className="text-gray-900">{selectedComplaint.customerPhone}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Alamat:</span>
                    <p className="text-gray-900 mt-1">{selectedComplaint.customerAddress}</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm text-gray-900 mb-2">Deskripsi Keluhan</h4>
                <p className="text-sm text-gray-600">{selectedComplaint.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Dibuat:</span>
                  <p className="text-gray-900">
                    {new Date(selectedComplaint.createdAt).toLocaleString('id-ID')}
                  </p>
                </div>
                {selectedComplaint.assignedTo && (
                  <div>
                    <span className="text-gray-600">Ditugaskan ke:</span>
                    <p className="text-gray-900">{selectedComplaint.assignedTo}</p>
                  </div>
                )}
              </div>

              {userRole === 'admin' && selectedComplaint.status === 'pending' && (
                <div className="pt-4 border-t">
                  <label className="block text-sm text-gray-700 mb-2">Tugaskan ke Teknisi</label>
                  <div className="flex gap-3">
                    <select className="flex-1 px-3 py-2 border rounded-lg">
                      <option>Pilih Teknisi</option>
                      <option>Budi Santoso</option>
                      <option>Rudi Hermawan</option>
                      <option>Ahmad Yani</option>
                    </select>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                      Tugaskan
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
