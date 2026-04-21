import { useState } from 'react';
import { 
  BarChart3,
  LogOut, 
  Menu, 
  X, 
  Wifi,
  TrendingUp,
  Users,
  DollarSign,
  AlertCircle
} from 'lucide-react';
import type { User } from '../App';
import { Analytics } from './analytics';

interface ManagementDashboardProps {
  user: User;
  onLogout: () => void;
}

export function ManagementDashboard({ user, onLogout }: ManagementDashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const overviewStats = [
    { label: 'Total Pelanggan', value: '1,247', change: '+12%', trend: 'up', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Pendapatan Bulan Ini', value: 'Rp 247,5 Jt', change: '+8%', trend: 'up', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Customer Retention', value: '94.3%', change: '+1.2%', trend: 'up', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Keluhan Aktif', value: '23', change: '-15%', trend: 'down', icon: AlertCircle, color: 'text-orange-600', bg: 'bg-orange-100' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r transform transition-transform lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
              <Wifi className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-blue-900">SILJI</h2>
              <p className="text-xs text-gray-500">Portal Manajemen</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <nav className="p-4">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 bg-orange-50 text-orange-700">
            <BarChart3 className="w-5 h-5" />
            <span>Laporan & Analitik</span>
          </button>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
          <div className="flex items-center gap-3 mb-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center text-white">
              M
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm truncate">{user.name}</p>
              <p className="text-xs text-gray-500">Manajemen</p>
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
              <h1 className="text-gray-900">Laporan & Analitik</h1>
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
          {/* Quick Overview */}
          <div className="mb-6">
            <h2 className="text-gray-900 mb-4">Overview Operasional</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {overviewStats.map((stat) => (
                <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm border">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                      <h3 className="text-gray-900">{stat.value}</h3>
                    </div>
                    <div className={`${stat.bg} p-3 rounded-lg`}>
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingUp className="w-4 h-4 rotate-180" />
                    )}
                    <span>{stat.change} dari bulan lalu</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Analytics Component */}
          <Analytics />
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
