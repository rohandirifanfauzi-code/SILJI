import { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  MessageSquare, 
  ClipboardList,
  BarChart3,
  LogOut,
  Menu,
  X,
  Wifi,
  DollarSign,
  UserCheck,
  AlertCircle
} from 'lucide-react';
import type { User } from '../App';
import { CustomerManagement } from './customer-management';
import { BillingManagement } from './billing-management';
import { ComplaintManagement } from './complaint-management';
import { TaskManagement } from './task-management';
import { Analytics } from './analytics';

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

type MenuItem = 'dashboard' | 'customers' | 'billing' | 'complaints' | 'tasks' | 'analytics';

export function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [activeMenu, setActiveMenu] = useState<MenuItem>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard' as MenuItem, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'customers' as MenuItem, label: 'Kelola Pelanggan', icon: Users },
    { id: 'billing' as MenuItem, label: 'Tagihan & Pembayaran', icon: CreditCard },
    { id: 'complaints' as MenuItem, label: 'Keluhan', icon: MessageSquare },
    { id: 'tasks' as MenuItem, label: 'Task Teknisi', icon: ClipboardList },
    { id: 'analytics' as MenuItem, label: 'Laporan & Analitik', icon: BarChart3 },
  ];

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
              <p className="text-xs text-gray-500">MyRingNet</p>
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
            <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white">
              A
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm truncate">{user.name}</p>
              <p className="text-xs text-gray-500">Administrator</p>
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
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden"
              >
                <Menu className="w-6 h-6 text-gray-700" />
              </button>
              <h1 className="text-gray-900">
                {menuItems.find(item => item.id === activeMenu)?.label || 'Dashboard'}
              </h1>
            </div>
            <div className="text-sm text-gray-600">
              {new Date().toLocaleDateString('id-ID', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="p-6">
          {activeMenu === 'dashboard' && <DashboardOverview />}
          {activeMenu === 'customers' && <CustomerManagement />}
          {activeMenu === 'billing' && <BillingManagement />}
          {activeMenu === 'complaints' && <ComplaintManagement userRole="admin" />}
          {activeMenu === 'tasks' && <TaskManagement userRole="admin" />}
          {activeMenu === 'analytics' && <Analytics />}
        </main>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}

function DashboardOverview() {
  const stats = [
    { 
      label: 'Total Pelanggan', 
      value: '1,247', 
      change: '+12%',
      icon: Users,
      color: 'bg-blue-500'
    },
    { 
      label: 'Pelanggan Aktif', 
      value: '1,089', 
      change: '+5%',
      icon: UserCheck,
      color: 'bg-green-500'
    },
    { 
      label: 'Pendapatan Bulan Ini', 
      value: 'Rp 247,5 Jt', 
      change: '+8%',
      icon: DollarSign,
      color: 'bg-purple-500'
    },
    { 
      label: 'Keluhan Pending', 
      value: '23', 
      change: '-15%',
      icon: AlertCircle,
      color: 'bg-orange-500'
    },
  ];

  const recentComplaints = [
    { id: 'KLH001', customer: 'Andi Wijaya', issue: 'Internet lambat', status: 'pending', time: '5 menit lalu' },
    { id: 'KLH002', customer: 'Siti Nurhaliza', issue: 'Tidak bisa konek', status: 'in_progress', time: '15 menit lalu' },
    { id: 'KLH003', customer: 'Budi Hartono', issue: 'Modem berkedip merah', status: 'in_progress', time: '1 jam lalu' },
  ];

  const technicianStatus = [
    { id: 1, name: 'Budi Santoso', status: 'available', tasks: 2 },
    { id: 2, name: 'Rudi Hermawan', status: 'on_task', tasks: 1 },
    { id: 3, name: 'Ahmad Yani', status: 'on_task', tasks: 3 },
    { id: 4, name: 'Dedi Kusuma', status: 'available', tasks: 0 },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                <h3 className="text-gray-900 mb-1">{stat.value}</h3>
                <span className="text-xs text-green-600">{stat.change} dari bulan lalu</span>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Complaints */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-gray-900 mb-4">Keluhan Terbaru</h3>
          <div className="space-y-3">
            {recentComplaints.map((complaint) => (
              <div key={complaint.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-gray-500">{complaint.id}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      complaint.status === 'pending' 
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {complaint.status === 'pending' ? 'Pending' : 'Dikerjakan'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-900">{complaint.customer}</p>
                  <p className="text-sm text-gray-600">{complaint.issue}</p>
                </div>
                <span className="text-xs text-gray-500">{complaint.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Technician Status */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-gray-900 mb-4">Status Teknisi Real-time</h3>
          <div className="space-y-3">
            {technicianStatus.map((tech) => (
              <div key={tech.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white">
                    {tech.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm text-gray-900">{tech.name}</p>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        tech.status === 'available' ? 'bg-green-500' : 'bg-blue-500'
                      }`} />
                      <span className="text-xs text-gray-600">
                        {tech.status === 'available' ? 'Tersedia' : 'Sedang Tugas'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-900">{tech.tasks}</p>
                  <p className="text-xs text-gray-500">tugas</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
