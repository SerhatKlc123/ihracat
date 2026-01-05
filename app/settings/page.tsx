'use client';

import { useState } from 'react';
import { MainLayout } from '@/components/layout';
import { Input, Button, Toggle, Toast, ToastContainer } from '@/components/ui';
import { currentUser } from '@/lib/dummy-data';
import {
  User,
  Mail,
  Phone,
  Building2,
  Shield,
  Bell,
  Moon,
  Globe,
  Save,
  Key,
} from 'lucide-react';

export default function SettingsPage() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: true,
  });
  const [darkMode, setDarkMode] = useState(true);

  const handleSave = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <MainLayout title="Ayarlar">
      <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
        {/* Profile Section */}
        <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-800/50">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <User className="w-5 h-5 text-indigo-400" />
              Profil Bilgileri
            </h3>
            <p className="text-sm text-slate-400 mt-1">Hesap bilgilerinizi görüntüleyin</p>
          </div>

          <div className="p-6">
            <div className="flex items-start gap-6 mb-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg">
                <User className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-semibold text-white">{currentUser.name}</h4>
                <p className="text-slate-400 flex items-center gap-2 mt-1">
                  <Shield className="w-4 h-4" />
                  {currentUser.role === 'admin' ? 'Yönetici' : 'Kullanıcı'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-sm text-slate-400 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  E-posta
                </label>
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white">
                  {currentUser.email}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm text-slate-400 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Kullanıcı ID
                </label>
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white font-mono">
                  {currentUser.id}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-800/50">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Bell className="w-5 h-5 text-indigo-400" />
              Bildirim Ayarları
            </h3>
            <p className="text-sm text-slate-400 mt-1">Bildirim tercihlerinizi yönetin</p>
          </div>

          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium">E-posta Bildirimleri</h4>
                <p className="text-sm text-slate-400">Önemli güncellemeler için e-posta alın</p>
              </div>
              <Toggle
                checked={notifications.email}
                onChange={(checked) => setNotifications({ ...notifications, email: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium">Push Bildirimleri</h4>
                <p className="text-sm text-slate-400">Tarayıcı bildirimleri alın</p>
              </div>
              <Toggle
                checked={notifications.push}
                onChange={(checked) => setNotifications({ ...notifications, push: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium">SMS Bildirimleri</h4>
                <p className="text-sm text-slate-400">Kritik uyarılar için SMS alın</p>
              </div>
              <Toggle
                checked={notifications.sms}
                onChange={(checked) => setNotifications({ ...notifications, sms: checked })}
              />
            </div>
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-800/50">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Moon className="w-5 h-5 text-indigo-400" />
              Görünüm Ayarları
            </h3>
            <p className="text-sm text-slate-400 mt-1">Tema ve dil tercihlerinizi ayarlayın</p>
          </div>

          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium">Karanlık Mod</h4>
                <p className="text-sm text-slate-400">Karanlık tema kullan</p>
              </div>
              <Toggle
                checked={darkMode}
                onChange={setDarkMode}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium">Dil</h4>
                <p className="text-sm text-slate-400">Arayüz dili</p>
              </div>
              <div className="flex items-center gap-2 bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-2 text-white">
                <Globe className="w-4 h-4 text-slate-400" />
                Türkçe
              </div>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-800/50">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Key className="w-5 h-5 text-indigo-400" />
              Güvenlik
            </h3>
            <p className="text-sm text-slate-400 mt-1">Şifre ve güvenlik ayarları</p>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium">Şifre Değiştir</h4>
                <p className="text-sm text-slate-400">Son değişiklik: 30 gün önce</p>
              </div>
              <Button variant="outline" size="sm">
                <Key className="w-4 h-4" />
                Değiştir
              </Button>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSave}>
            <Save className="w-4 h-4" />
            Değişiklikleri Kaydet
          </Button>
        </div>

        {/* Success Toast */}
        {showSuccess && (
          <ToastContainer>
            <Toast
              type="success"
              title="Ayarlar kaydedildi!"
              onClose={() => setShowSuccess(false)}
            />
          </ToastContainer>
        )}
      </div>
    </MainLayout>
  );
}

