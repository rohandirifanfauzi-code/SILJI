import { useState } from 'react';
import { MapPin, Phone, Calendar, CheckCircle2, Clock, Upload, Image as ImageIcon } from 'lucide-react';

interface Task {
  id: string;
  complaintId: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  issue: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'assigned' | 'in_progress' | 'completed';
  assignedTo: string;
  assignedAt: string;
  dueDate: string;
  completedAt?: string;
  photos?: string[];
  notes?: string;
}

const mockTasks: Task[] = [
  {
    id: 'TSK001',
    complaintId: 'KLH002',
    customerId: 'CST002',
    customerName: 'Siti Nurhaliza',
    customerPhone: '081234567891',
    customerAddress: 'Jl. Sudirman No. 45, Bandung',
    issue: 'Tidak bisa konek',
    description: 'Internet mati total, lampu modem merah semua',
    priority: 'high',
    status: 'in_progress',
    assignedTo: 'Budi Santoso',
    assignedAt: '2024-11-30T07:20:00',
    dueDate: '2024-11-30T17:00:00',
  },
  {
    id: 'TSK002',
    complaintId: 'KLH003',
    customerId: 'CST003',
    customerName: 'Budi Hartono',
    customerPhone: '081234567892',
    customerAddress: 'Jl. Gatot Subroto No. 78, Surabaya',
    issue: 'Gangguan berulang',
    description: 'Internet sering putus-putus setiap sore',
    priority: 'medium',
    status: 'completed',
    assignedTo: 'Rudi Hermawan',
    assignedAt: '2024-11-29T14:25:00',
    dueDate: '2024-11-30T12:00:00',
    completedAt: '2024-11-30T10:00:00',
    notes: 'Sudah diganti kabel fiber yang rusak',
  },
  {
    id: 'TSK003',
    complaintId: 'KLH004',
    customerId: 'CST005',
    customerName: 'Ahmad Rizki',
    customerPhone: '081234567895',
    customerAddress: 'Jl. Ahmad Yani No. 90, Malang',
    issue: 'Instalasi baru',
    description: 'Pemasangan internet paket baru',
    priority: 'low',
    status: 'assigned',
    assignedTo: 'Ahmad Yani',
    assignedAt: '2024-11-30T09:00:00',
    dueDate: '2024-12-01T16:00:00',
  },
];

interface TaskManagementProps {
  userRole: 'admin' | 'technician';
  userId?: string;
}

export function TaskManagement({ userRole }: TaskManagementProps) {
  const [tasks] = useState<Task[]>(mockTasks);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [completionNotes, setCompletionNotes] = useState('');

  const getPriorityBadge = (priority: Task['priority']) => {
    const config = {
      low: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Rendah' },
      medium: { bg: 'bg-orange-100', text: 'text-orange-700', label: 'Sedang' },
      high: { bg: 'bg-red-100', text: 'text-red-700', label: 'Tinggi' },
    };
    const { bg, text, label } = config[priority];
    return <span className={`px-2 py-1 rounded-full text-xs ${bg} ${text}`}>{label}</span>;
  };

  const getStatusBadge = (status: Task['status']) => {
    const config = {
      assigned: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Ditugaskan' },
      in_progress: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Dikerjakan' },
      completed: { bg: 'bg-green-100', text: 'text-green-700', label: 'Selesai' },
    };
    const { bg, text, label } = config[status];
    return <span className={`px-2 py-1 rounded-full text-xs ${bg} ${text}`}>{label}</span>;
  };

  const handleCompleteTask = () => {
    // Simulate completing task
    alert('Task berhasil diselesaikan!');
    setShowCompleteModal(false);
    setCompletionNotes('');
    setSelectedTask(null);
  };

  return (
    <div className="space-y-6">
      {/* Stats for Technician View */}
      {userRole === 'technician' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Ditugaskan</p>
              <Clock className="w-5 h-5 text-yellow-500" />
            </div>
            <h3 className="text-gray-900">
              {tasks.filter(t => t.status === 'assigned').length}
            </h3>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Dikerjakan</p>
              <Clock className="w-5 h-5 text-blue-500" />
            </div>
            <h3 className="text-gray-900">
              {tasks.filter(t => t.status === 'in_progress').length}
            </h3>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Selesai Hari Ini</p>
              <CheckCircle2 className="w-5 h-5 text-green-500" />
            </div>
            <h3 className="text-gray-900">
              {tasks.filter(t => t.status === 'completed').length}
            </h3>
          </div>
        </div>
      )}

      {/* Task List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="text-gray-900 mb-1">{task.issue}</h4>
                <p className="text-sm text-gray-600">{task.id} • {task.complaintId}</p>
              </div>
              <div className="flex gap-2">
                {getPriorityBadge(task.priority)}
                {getStatusBadge(task.status)}
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{task.customerName}</p>
                  <p className="text-sm text-gray-600">{task.customerAddress}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-gray-400" />
                <a href={`tel:${task.customerPhone}`} className="text-blue-600 hover:underline">
                  {task.customerPhone}
                </a>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span>Deadline: {new Date(task.dueDate).toLocaleString('id-ID')}</span>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{task.description}</p>

            {userRole === 'admin' && (
              <div className="text-xs text-gray-500 mb-4">
                Teknisi: <span className="text-blue-600">{task.assignedTo}</span>
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={() => setSelectedTask(task)}
                className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm"
              >
                Lihat Detail
              </button>
              {userRole === 'technician' && task.status !== 'completed' && (
                <button
                  onClick={() => {
                    setSelectedTask(task);
                    setShowCompleteModal(true);
                  }}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                >
                  {task.status === 'assigned' ? 'Mulai' : 'Selesaikan'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedTask && !showCompleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-gray-900 mb-2">{selectedTask.issue}</h3>
                <p className="text-sm text-gray-600">{selectedTask.id}</p>
              </div>
              <button
                onClick={() => setSelectedTask(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex gap-2">
                {getPriorityBadge(selectedTask.priority)}
                {getStatusBadge(selectedTask.status)}
              </div>

              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <h4 className="text-sm text-gray-900">Informasi Pelanggan</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Nama:</span>
                    <span className="text-gray-900">{selectedTask.customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Telepon:</span>
                    <a href={`tel:${selectedTask.customerPhone}`} className="text-blue-600">
                      {selectedTask.customerPhone}
                    </a>
                  </div>
                  <div>
                    <span className="text-gray-600">Alamat:</span>
                    <p className="text-gray-900 mt-1">{selectedTask.customerAddress}</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm text-gray-900 mb-2">Deskripsi Masalah</h4>
                <p className="text-sm text-gray-600">{selectedTask.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Ditugaskan:</span>
                  <p className="text-gray-900">
                    {new Date(selectedTask.assignedAt).toLocaleString('id-ID')}
                  </p>
                </div>
                <div>
                  <span className="text-gray-600">Deadline:</span>
                  <p className="text-gray-900">
                    {new Date(selectedTask.dueDate).toLocaleString('id-ID')}
                  </p>
                </div>
              </div>

              {selectedTask.notes && (
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="text-sm text-green-900 mb-2">Catatan Penyelesaian</h4>
                  <p className="text-sm text-green-700">{selectedTask.notes}</p>
                </div>
              )}

              <div className="flex gap-3 pt-4 border-t">
                <button
                  onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(selectedTask.customerAddress)}`, '_blank')}
                  className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  Buka Maps
                </button>
                <a
                  href={`tel:${selectedTask.customerPhone}`}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm text-center"
                >
                  Hubungi Pelanggan
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Complete Task Modal */}
      {showCompleteModal && selectedTask && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-gray-900 mb-6">Selesaikan Tugas</h3>

            <div className="space-y-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-blue-900">{selectedTask.issue}</p>
                <p className="text-sm text-blue-700">{selectedTask.customerName}</p>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  Catatan Pekerjaan <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={completionNotes}
                  onChange={(e) => setCompletionNotes(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={4}
                  placeholder="Jelaskan apa yang telah dikerjakan..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">
                  Upload Foto Bukti Pekerjaan
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-1">Klik untuk upload foto</p>
                  <p className="text-xs text-gray-500">Maksimal 5 foto (JPG, PNG)</p>
                  <input type="file" multiple accept="image/*" className="hidden" />
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t">
                <button
                  onClick={() => {
                    setShowCompleteModal(false);
                    setCompletionNotes('');
                  }}
                  className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50"
                >
                  Batal
                </button>
                <button
                  onClick={handleCompleteTask}
                  disabled={!completionNotes.trim()}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Selesaikan Tugas
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
