'use client';

import { cn } from '@/lib/utils';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  Building2,
  Users,
  Settings,
  ChevronLeft,
  Package,
  LogOut,
} from 'lucide-react';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { id: 'job-orders', label: 'İş Emirleri', icon: FileText, href: '/job-orders' },
  { id: 'companies', label: 'Firmalar', icon: Building2, href: '/companies' },
  { id: 'users', label: 'Kullanıcılar', icon: Users, href: '/users' },
  { id: 'settings', label: 'Ayarlar', icon: Settings, href: '/settings' },
];

export interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

export function Sidebar({ collapsed = false, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-screen bg-gradient-to-b from-slate-950 to-slate-900 border-r border-slate-800/50',
        'flex flex-col transition-all duration-300 z-40',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800/50">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <Package className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <h1 className="text-lg font-bold text-white whitespace-nowrap">ExportJob</h1>
              <p className="text-xs text-slate-500 whitespace-nowrap">Yönetim Paneli</p>
            </div>
          )}
        </Link>
        <button
          onClick={onToggle}
          className={cn(
            'w-8 h-8 rounded-lg bg-slate-800/50 border border-slate-700/50 flex items-center justify-center',
            'text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all',
            collapsed && 'mx-auto'
          )}
        >
          <ChevronLeft className={cn('w-4 h-4 transition-transform', collapsed && 'rotate-180')} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3 overflow-y-auto">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200',
                    'group relative',
                    isActive
                      ? 'bg-gradient-to-r from-indigo-500/20 to-violet-500/10 text-white'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                  )}
                >
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gradient-to-b from-indigo-500 to-violet-500 rounded-r-full" />
                  )}
                  <item.icon className={cn('w-5 h-5 shrink-0', isActive && 'text-indigo-400')} />
                  {!collapsed && (
                    <span className="font-medium whitespace-nowrap">{item.label}</span>
                  )}
                  {collapsed && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 border border-slate-700/50 rounded-lg text-sm font-medium opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity whitespace-nowrap z-50">
                      {item.label}
                    </div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-slate-800/50">
        <Link
          href="/login"
          className={cn(
            'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all',
            'text-slate-400 hover:text-red-400 hover:bg-red-500/10'
          )}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && <span className="font-medium">Çıkış Yap</span>}
        </Link>
      </div>
    </aside>
  );
}

