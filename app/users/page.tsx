'use client';

import { useState } from 'react';
import { MainLayout } from '@/components/layout';
import { Button, Badge, Input, EmptyUsers, Modal, ModalFooter } from '@/components/ui';
import { dummyResponsiblePersons } from '@/lib/dummy-data';
import {
  Plus,
  Search,
  User,
  Mail,
  Phone,
  Eye,
  Pencil,
  Trash2,
  Shield,
  UserCheck,
} from 'lucide-react';

const mockUsers = [
  {
    id: '1',
    name: 'Admin Kullanıcı',
    email: 'admin@exportjob.com',
    phone: '+90 532 000 0000',
    role: 'admin',
    status: 'active',
  },
  ...dummyResponsiblePersons.map((p, i) => ({
    ...p,
    role: i % 2 === 0 ? 'manager' : 'user',
    status: i % 3 === 0 ? 'inactive' : 'active',
  })),
];

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<typeof mockUsers[0] | null>(null);

  const filteredUsers = mockUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoleBadge = (role: string) => {
    const variants: Record<string, { variant: 'success' | 'warning' | 'info'; label: string }> = {
      admin: { variant: 'success', label: 'Admin' },
      manager: { variant: 'warning', label: 'Yönetici' },
      user: { variant: 'info', label: 'Kullanıcı' },
    };
    return <Badge variant={variants[role]?.variant || 'info'}>{variants[role]?.label || role}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    return (
      <Badge variant={status === 'active' ? 'success' : 'danger'}>
        {status === 'active' ? 'Aktif' : 'Pasif'}
      </Badge>
    );
  };

  return (
    <MainLayout title="Kullanıcılar">
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">Kullanıcılar</h2>
            <p className="text-slate-400 mt-1">Sistem kullanıcılarını yönetin</p>
          </div>
          <Button>
            <Plus className="w-4 h-4" />
            Yeni Kullanıcı
          </Button>
        </div>

        {/* Filters */}
        <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-4">
          <Input
            placeholder="İsim veya e-posta ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftIcon={<Search className="w-4 h-4" />}
          />
        </div>

        {/* Users Grid */}
        {filteredUsers.length === 0 ? (
          <EmptyUsers />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                className="group bg-slate-900/50 border border-slate-800/50 rounded-2xl p-6 hover:border-slate-700/50 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg">
                    {user.role === 'admin' ? (
                      <Shield className="w-7 h-7 text-white" />
                    ) : user.role === 'manager' ? (
                      <UserCheck className="w-7 h-7 text-white" />
                    ) : (
                      <User className="w-7 h-7 text-white" />
                    )}
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => setSelectedUser(user)}
                      className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-white mb-1">{user.name}</h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Mail className="w-4 h-4" />
                    <span className="truncate">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Phone className="w-4 h-4" />
                    <span>{user.phone}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-4 border-t border-slate-800/50">
                  {getRoleBadge(user.role)}
                  {getStatusBadge(user.status)}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* User Detail Modal */}
        {selectedUser && (
          <Modal
            isOpen={!!selectedUser}
            onClose={() => setSelectedUser(null)}
            title="Kullanıcı Detayı"
            size="md"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{selectedUser.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    {getRoleBadge(selectedUser.role)}
                    {getStatusBadge(selectedUser.status)}
                  </div>
                </div>
              </div>

              <div className="space-y-4 bg-slate-800/30 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-slate-400" />
                  <div>
                    <div className="text-xs text-slate-500">E-posta</div>
                    <div className="text-white">{selectedUser.email}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-slate-400" />
                  <div>
                    <div className="text-xs text-slate-500">Telefon</div>
                    <div className="text-white">{selectedUser.phone}</div>
                  </div>
                </div>
              </div>
            </div>

            <ModalFooter>
              <Button variant="outline" onClick={() => setSelectedUser(null)}>
                Kapat
              </Button>
              <Button>Düzenle</Button>
            </ModalFooter>
          </Modal>
        )}
      </div>
    </MainLayout>
  );
}

