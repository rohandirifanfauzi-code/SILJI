import { useState } from 'react';
import { 
  ClipboardList, 
  LogOut, 
  Menu, 
  X, 
  Wifi,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';
import type { User } from '../App';
import { TaskManagement } from './task-management';
import { ComplaintManagement } from './complaint-management';

interface TechnicianDashboardProps {
  user: User;
  onLogout: () => void;
}

type MenuItem = 'tasks' | 'complaints';

export function TechnicianDashboard({ user, onLogout }: TechnicianDashboardProps) {
  const [activeMenu, setActiveMenu] = useState<MenuItem>('tasks');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'tasks' as MenuItem, label: 'Tugas Saya', icon: ClipboardList },
    { id: 'complaints' as MenuItem, label: 'Keluhan', icon: AlertCircle },
  ];

  const stats = {
    pending: 1,
    inProgress: 1,
    completed: 5,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r transform transition-transform lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
              <Wifi className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-blue-900">SILJI</h2>
              <p className="text-xs text-gray-500">Teknisi Portal</p>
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
                  ? 'bg-green-50 text-green-700'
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
            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm truncate">{user.name}</p>
              <p className="text-xs text-gray-500">Teknisi</p>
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
          {activeMenu === 'tasks' && (
            <>
              {/* Quick Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-xl p-6 shadow-sm border">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Tugas Pending</p>
                    <Clock className="w-5 h-5 text-yellow-500" />
                  </div>
                  <h3 className="text-gray-900">{stats.pending}</h3>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-sm border">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Sedang Dikerjakan</p>
                    <Clock className="w-5 h-5 text-blue-500" />
                  </div>
                  <h3 className="text-gray-900">{stats.inProgress}</h3>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-sm border">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-600">Selesai Bulan Ini</p>
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  </div>
                  <h3 className="text-gray-900">{stats.completed}</h3>
                </div>
              </div>
              <TaskManagement userRole="technician" userId={user.id} />
            </>
          )}
          {activeMenu === 'complaints' && <ComplaintManagement userRole="technician" userId={user.id} />}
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
