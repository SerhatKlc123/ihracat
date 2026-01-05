'use client';

import { cn } from '@/lib/utils';
import { Bell, Search, Menu, User } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui';

export interface HeaderProps {
  title?: string;
  onMenuClick?: () => void;
  showSearch?: boolean;
}

export function Header({ title, onMenuClick, showSearch = true }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="h-16 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50 flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden w-10 h-10 rounded-xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        {title && <h1 className="text-xl font-semibold text-white hidden sm:block">{title}</h1>}
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        {showSearch && (
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ara..."
              className="w-64 bg-slate-900/50 border border-slate-700/50 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
            />
          </div>
        )}

        {/* Notifications */}
        <button className="relative w-10 h-10 rounded-xl bg-slate-900/50 border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition-all">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full text-xs text-white flex items-center justify-center font-medium">
            3
          </span>
        </button>

        {/* User Profile */}
        <button className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-900/50 border border-slate-700/50 hover:border-slate-600 transition-all">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-sm font-medium text-white">Admin</p>
            <p className="text-xs text-slate-500">Yönetici</p>
          </div>
        </button>
      </div>
    </header>
  );
}

