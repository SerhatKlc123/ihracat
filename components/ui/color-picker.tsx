'use client';

import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { labelColors } from '@/lib/dummy-data';

export interface ColorPickerProps {
  label?: string;
  value: string;
  onChange: (color: string) => void;
  colors?: string[];
  className?: string;
}

export function ColorPicker({ label, value, onChange, colors = labelColors, className }: ColorPickerProps) {
  return (
    <div className={cn('w-full', className)}>
      {label && (
        <label className="block text-sm font-medium text-slate-300 mb-2">
          {label}
        </label>
      )}
      <div className="flex flex-wrap gap-2">
        {colors.map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => onChange(color)}
            className={cn(
              'w-8 h-8 rounded-lg transition-all duration-200 flex items-center justify-center',
              'hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900',
              value === color && 'ring-2 ring-white/50'
            )}
            style={{ backgroundColor: color, '--tw-ring-color': color } as React.CSSProperties}
          >
            {value === color && <Check className="w-4 h-4 text-white drop-shadow-md" />}
          </button>
        ))}
      </div>
    </div>
  );
}

