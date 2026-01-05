'use client';

import { cn } from '@/lib/utils';

export interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-[length:200%_100%] rounded-lg',
        className
      )}
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6">
      <div className="flex items-center gap-4 mb-4">
        <Skeleton className="w-12 h-12 rounded-xl" />
        <div className="flex-1">
          <Skeleton className="h-4 w-24 mb-2" />
          <Skeleton className="h-6 w-16" />
        </div>
      </div>
      <Skeleton className="h-3 w-full" />
    </div>
  );
}

export function SkeletonTableRow() {
  return (
    <tr className="border-b border-slate-700/50">
      <td className="px-4 py-4"><Skeleton className="h-4 w-24" /></td>
      <td className="px-4 py-4"><Skeleton className="h-4 w-32" /></td>
      <td className="px-4 py-4"><Skeleton className="h-4 w-20" /></td>
      <td className="px-4 py-4"><Skeleton className="h-4 w-24" /></td>
      <td className="px-4 py-4"><Skeleton className="h-4 w-16" /></td>
      <td className="px-4 py-4"><Skeleton className="h-8 w-20" /></td>
    </tr>
  );
}

export function SkeletonForm() {
  return (
    <div className="space-y-6">
      <div>
        <Skeleton className="h-4 w-20 mb-2" />
        <Skeleton className="h-11 w-full rounded-xl" />
      </div>
      <div>
        <Skeleton className="h-4 w-24 mb-2" />
        <Skeleton className="h-11 w-full rounded-xl" />
      </div>
      <div>
        <Skeleton className="h-4 w-16 mb-2" />
        <Skeleton className="h-24 w-full rounded-xl" />
      </div>
      <Skeleton className="h-11 w-32 rounded-xl" />
    </div>
  );
}

