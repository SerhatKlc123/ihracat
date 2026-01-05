'use client';

import { cn } from '@/lib/utils';
import { Inbox, FileX, Users, Building2, LucideIcon } from 'lucide-react';
import { Button } from './button';

export interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState({ icon: Icon = Inbox, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 px-4 text-center', className)}>
      <div className="w-16 h-16 rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-slate-500" />
      </div>
      <h3 className="text-lg font-medium text-white mb-2">{title}</h3>
      {description && <p className="text-sm text-slate-400 max-w-sm mb-6">{description}</p>}
      {action && (
        <Button onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}

export function EmptyJobOrders({ onAction }: { onAction?: () => void }) {
  return (
    <EmptyState
      icon={FileX}
      title="Henüz iş emri yok"
      description="İlk iş emrinizi oluşturarak başlayın"
      action={onAction ? { label: 'İş Emri Oluştur', onClick: onAction } : undefined}
    />
  );
}

export function EmptyCompanies({ onAction }: { onAction?: () => void }) {
  return (
    <EmptyState
      icon={Building2}
      title="Henüz firma yok"
      description="İlk firmanızı ekleyerek başlayın"
      action={onAction ? { label: 'Firma Ekle', onClick: onAction } : undefined}
    />
  );
}

export function EmptyUsers({ onAction }: { onAction?: () => void }) {
  return (
    <EmptyState
      icon={Users}
      title="Henüz kullanıcı yok"
      description="İlk kullanıcınızı ekleyerek başlayın"
      action={onAction ? { label: 'Kullanıcı Ekle', onClick: onAction } : undefined}
    />
  );
}

