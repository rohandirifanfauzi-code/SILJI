import { BarChart3, TrendingUp, Users, DollarSign, Download } from 'lucide-react';

export function Analytics() {
  const monthlyRevenue = [
    { month: 'Jan', revenue: 185000000, customers: 980 },
    { month: 'Feb', revenue: 195000000, customers: 1015 },
    { month: 'Mar', revenue: 205000000, customers: 1050 },
    { month: 'Apr', revenue: 215000000, customers: 1085 },
    { month: 'May', revenue: 220000000, customers: 1120 },
    { month: 'Jun', revenue: 225000000, customers: 1155 },
    { month: 'Jul', revenue: 230000000, customers: 1180 },
    { month: 'Aug', revenue: 235000000, customers: 1205 },
    { month: 'Sep', revenue: 240000000, customers: 1225 },
    { month: 'Oct', revenue: 245000000, customers: 1240 },
    { month: 'Nov', revenue: 247500000, customers: 1247 },
  ];

  const packageDistribution = [
    { package: 'Paket Standard 25 Mbps', customers: 487, percentage: 39 },
    { package: 'Paket Premium 50 Mbps', customers: 562, percentage: 45 },
    { package: 'Paket Business 100 Mbps', customers: 198, percentage: 16 },
  ];

  const technicianPerformance = [
    { name: 'Budi Santoso', completed: 45, average: 4.5, rating: 4.8 },
    { name: 'Rudi Hermawan', completed: 38, average: 4.2, rating: 4.6 },
    { name: 'Ahmad Yani', completed: 42, average: 4.8, rating: 4.9 },
    { name: 'Dedi Kusuma', completed: 35, average: 4.0, rating: 4.5 },
  ];

  const complaintTrends = [
    { category: 'Internet Lambat', count: 45, percentage: 35 },
    { category: 'Tidak Bisa Konek', count: 38, percentage: 30 },
    { category: 'Gangguan Berulang', count: 25, percentage: 20 },
    { category: 'Lainnya', count: 19, percentage: 15 },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const maxRevenue = Math.max(...monthlyRevenue.map(m => m.revenue));

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Pendapatan 2024</p>
              <h3 className="text-gray-900">Rp 2,64 M</h3>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>+12.5% dari tahun lalu</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Pelanggan</p>
              <h3 className="text-gray-900">1,247</h3>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm text-blue-600">
            <TrendingUp className="w-4 h-4" />
            <span>+27 pelanggan bulan ini</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Rata-rata ARPU</p>
              <h3 className="text-gray-900">Rp 198K</h3>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <BarChart3 className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm text-purple-600">
            <TrendingUp className="w-4 h-4" />
            <span>+5.2% dari bulan lalu</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Customer Retention</p>
              <h3 className="text-gray-900">94.3%</h3>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>+1.2% dari bulan lalu</span>
          </div>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-gray-900">Tren Pendapatan & Pelanggan</h3>
          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 text-sm">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
        <div className="space-y-3">
          {monthlyRevenue.map((data) => (
            <div key={data.month} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 w-12">{data.month}</span>
                <span className="text-gray-900">{formatCurrency(data.revenue)}</span>
                <span className="text-gray-600 text-xs">{data.customers} pelanggan</span>
              </div>
              <div className="bg-gray-100 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all"
                  style={{ width: `${(data.revenue / maxRevenue) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Package Distribution */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-gray-900 mb-6">Distribusi Paket Pelanggan</h3>
          <div className="space-y-4">
            {packageDistribution.map((pkg) => (
              <div key={pkg.package}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">{pkg.package}</span>
                  <span className="text-sm text-gray-900">
                    {pkg.customers} ({pkg.percentage}%)
                  </span>
                </div>
                <div className="bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full"
                    style={{ width: `${pkg.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Complaint Trends */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-gray-900 mb-6">Kategori Keluhan Terbanyak</h3>
          <div className="space-y-4">
            {complaintTrends.map((complaint) => (
              <div key={complaint.category}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">{complaint.category}</span>
                  <span className="text-sm text-gray-900">
                    {complaint.count} ({complaint.percentage}%)
                  </span>
                </div>
                <div className="bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-orange-500 to-red-500 h-full rounded-full"
                    style={{ width: `${complaint.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Technician Performance */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h3 className="text-gray-900 mb-6">Performa Teknisi</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b">
              <tr>
                <th className="px-4 py-3 text-left text-sm text-gray-600">Nama Teknisi</th>
                <th className="px-4 py-3 text-center text-sm text-gray-600">Tugas Selesai</th>
                <th className="px-4 py-3 text-center text-sm text-gray-600">Rata-rata Waktu (jam)</th>
                <th className="px-4 py-3 text-center text-sm text-gray-600">Rating Pelanggan</th>
                <th className="px-4 py-3 text-center text-sm text-gray-600">Performa</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {technicianPerformance.map((tech) => (
                <tr key={tech.name} className="hover:bg-gray-50">
                  <td className="px-4 py-4 text-sm text-gray-900">{tech.name}</td>
                  <td className="px-4 py-4 text-sm text-gray-900 text-center">{tech.completed}</td>
                  <td className="px-4 py-4 text-sm text-gray-900 text-center">{tech.average}</td>
                  <td className="px-4 py-4 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <span className="text-sm text-gray-900">{tech.rating}</span>
                      <span className="text-yellow-500">★</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-center">
                      <div className="bg-gray-100 rounded-full h-2 w-24 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-green-500 to-green-600 h-full rounded-full"
                          style={{ width: `${(tech.rating / 5) * 100}%` }}
                        />
                      </div>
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
