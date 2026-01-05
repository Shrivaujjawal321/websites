'use client';

import { ReactNode } from 'react';
import clsx from 'clsx';

interface DottedSurfaceProps {
  children?: ReactNode;
  className?: string;
  variant?: 'default' | 'light' | 'dense';
  overlay?: boolean;
}

export default function DottedSurface({
  children,
  className = '',
  variant = 'default',
  overlay = false
}: DottedSurfaceProps) {
  const dotPatterns = {
    default: 'dotted-surface',
    light: 'dotted-surface-light',
    dense: 'dotted-surface-dense'
  };

  return (
    <div className={clsx('relative', className)}>
      {/* Dotted background layer */}
      <div
        className={clsx(
          'absolute inset-0 pointer-events-none',
          dotPatterns[variant],
          overlay && 'opacity-30'
        )}
        aria-hidden="true"
      />

      {/* Content layer */}
      {children && (
        <div className="relative z-10">
          {children}
        </div>
      )}
    </div>
  );
}
