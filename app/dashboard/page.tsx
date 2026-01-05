'use client';

import { MainLayout } from '@/components/layout';
import { Badge, ColorDot, Button } from '@/components/ui';
import { dashboardStats, dummyJobOrders } from '@/lib/dummy-data';
import { formatDate, formatDateTime } from '@/lib/utils';
import {
  FileText,
  TrendingUp,
  Clock,
  Plus,
  ArrowUpRight,
  Calendar,
  Building2,
  User,
} from 'lucide-react';
import Link from 'next/link';

const statCards = [
  {
    title: 'Toplam İş Emri',
    value: dashboardStats.totalJobOrders,
    icon: FileText,
    gradient: 'from-blue-500 to-cyan-500',
    bgGlow: 'bg-blue-500/20',
    change: '+12%',
    changeType: 'up' as const,
  },
  {
    title: 'Aktif İşler',
    value: dashboardStats.activeJobs,
    icon: TrendingUp,
    gradient: 'from-emerald-500 to-teal-500',
    bgGlow: 'bg-emerald-500/20',
    change: '+5%',
    changeType: 'up' as const,
  },
  {
    title: 'Yaklaşan Deadline',
    value: dashboardStats.upcomingDeadlines,
    icon: Clock,
    gradient: 'from-amber-500 to-orange-500',
    bgGlow: 'bg-amber-500/20',
    change: '3 gün içinde',
    changeType: 'neutral' as const,
  },
];

export default function DashboardPage() {
  const recentOrders = dummyJobOrders.slice(0, 5);

  return (
    <MainLayout title="Dashboard">
      <div className="space-y-8 animate-fade-in">
        {/* Welcome Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">Merhaba, Admin 👋</h2>
            <p className="text-slate-400 mt-1">İşte bugünkü özet bilgileriniz</p>
          </div>
          <Link href="/job-orders/new">
            <Button>
              <Plus className="w-4 h-4" />
              Yeni İş Emri
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {statCards.map((stat, index) => (
            <div
              key={stat.title}
              className="relative group bg-slate-900/50 border border-slate-800/50 rounded-2xl p-6 hover:border-slate-700/50 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Glow effect */}
              <div className={`absolute inset-0 ${stat.bgGlow} rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity`} />
              
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className={`text-sm font-medium ${
                    stat.changeType === 'up' ? 'text-emerald-400' : 'text-slate-400'
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-slate-400">{stat.title}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Job Orders */}
        <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-slate-800/50">
            <div>
              <h3 className="text-lg font-semibold text-white">Son İş Emirleri</h3>
              <p className="text-sm text-slate-400 mt-1">Son oluşturulan iş emirleri</p>
            </div>
            <Link href="/job-orders">
              <Button variant="ghost" size="sm">
                Tümünü Gör
                <ArrowUpRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-800/30">
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                    İş Emri
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Firma
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Sorumlu
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Deadline
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                    Durum
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <ColorDot color={order.labelColor} />
                        <div>
                          <div className="text-sm font-medium text-white">{order.name}</div>
                          <div className="text-xs text-slate-500">{order.exportCode}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-300">
                        <Building2 className="w-4 h-4 text-slate-500" />
                        {order.companyName}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-300">
                        <User className="w-4 h-4 text-slate-500" />
                        {order.responsiblePerson.name}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-300">
                        <Calendar className="w-4 h-4 text-slate-500" />
                        {formatDateTime(order.deadline)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={
                          order.status === 'active'
                            ? 'success'
                            : order.status === 'completed'
                            ? 'info'
                            : order.status === 'cancelled'
                            ? 'danger'
                            : 'warning'
                        }
                      >
                        {order.status === 'active'
                          ? 'Aktif'
                          : order.status === 'completed'
                          ? 'Tamamlandı'
                          : order.status === 'cancelled'
                          ? 'İptal'
                          : 'Beklemede'}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Yeni İş Emri', href: '/job-orders/new', icon: FileText, color: 'from-indigo-500 to-violet-500' },
            { label: 'Firma Ekle', href: '/companies/new', icon: Building2, color: 'from-emerald-500 to-teal-500' },
            { label: 'Tüm İş Emirleri', href: '/job-orders', icon: TrendingUp, color: 'from-amber-500 to-orange-500' },
            { label: 'Ayarlar', href: '/settings', icon: Clock, color: 'from-pink-500 to-rose-500' },
          ].map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="group flex items-center gap-4 p-4 bg-slate-900/50 border border-slate-800/50 rounded-xl hover:border-slate-700/50 transition-all"
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <action.icon className="w-5 h-5 text-white" />
              </div>
              <span className="font-medium text-slate-300 group-hover:text-white transition-colors">
                {action.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}

