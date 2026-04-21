import { useState } from 'react';
import { Wifi, User, Lock } from 'lucide-react';
import type { User as UserType } from '../App';

interface LoginProps {
  onLogin: (user: UserType) => void;
}

// Mock users untuk demo
const mockUsers = {
  admin: {
    id: '1',
    name: 'Admin MyRingNet',
    email: 'admin@myringnet.com',
    role: 'admin' as const,
  },
  technician: {
    id: '2',
    name: 'Budi Santoso',
    email: 'budi@myringnet.com',
    role: 'technician' as const,
  },
  customer: {
    id: '3',
    name: 'Andi Wijaya',
    email: 'andi@email.com',
    role: 'customer' as const,
  },
  management: {
    id: '4',
    name: 'Manager Operasional',
    email: 'manager@myringnet.com',
    role: 'management' as const,
  },
};

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple mock authentication
    if (email === 'admin@myringnet.com') {
      onLogin(mockUsers.admin);
    } else if (email === 'budi@myringnet.com') {
      onLogin(mockUsers.technician);
    } else if (email === 'andi@email.com') {
      onLogin(mockUsers.customer);
    } else if (email === 'manager@myringnet.com') {
      onLogin(mockUsers.management);
    } else {
      alert('Email tidak ditemukan. Gunakan salah satu dari: admin@myringnet.com, budi@myringnet.com, andi@email.com, atau manager@myringnet.com');
    }
  };

  const quickLogin = (role: keyof typeof mockUsers) => {
    onLogin(mockUsers[role]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Logo & Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4">
              <Wifi className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-blue-900 mb-1">SILJI MyRingNet</h1>
            <p className="text-gray-600">Sistem Informasi Layanan Jaringan Internet</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5 mb-6">
            <div>
              <label htmlFor="email" className="block text-gray-700 mb-2">
                Email
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="masukkan email anda"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="masukkan password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition-colors"
            >
              Masuk
            </button>
          </form>

          {/* Quick Login Demo */}
          <div className="border-t pt-6">
            <p className="text-center text-gray-600 mb-3">Demo Quick Login:</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => quickLogin('admin')}
                className="px-3 py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg text-sm transition-colors"
              >
                Admin
              </button>
              <button
                onClick={() => quickLogin('technician')}
                className="px-3 py-2 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg text-sm transition-colors"
              >
                Teknisi
              </button>
              <button
                onClick={() => quickLogin('customer')}
                className="px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-sm transition-colors"
              >
                Pelanggan
              </button>
              <button
                onClick={() => quickLogin('management')}
                className="px-3 py-2 bg-orange-50 hover:bg-orange-100 text-orange-700 rounded-lg text-sm transition-colors"
              >
                Manajemen
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
