"use client";

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface SectionDividerProps {
  className?: string;
}

export function SectionDivider({ className }: SectionDividerProps) {
  const lineRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lineRef.current || !dotRef.current) return;

    const line = lineRef.current;
    const dot = dotRef.current;

    line.style.transform = 'scaleX(0)';
    dot.style.transform = 'scale(0)';
    dot.style.opacity = '0';

    const handleScroll = () => {
      const rect = line.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top < windowHeight * 0.8 && rect.bottom > windowHeight * 0.2) {
        line.style.transition = 'transform 1s ease-out';
        line.style.transform = 'scaleX(1)';

        setTimeout(() => {
          dot.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease';
          dot.style.transform = 'scale(1)';
          dot.style.opacity = '1';
        }, 300);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={cn('relative flex items-center justify-center py-16', className)}>
      <div
        ref={lineRef}
        className="w-1/3 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent origin-center"
      />
      <div
        ref={dotRef}
        className="absolute w-3 h-3 bg-gold rounded-full shadow-[0_0_20px_rgba(201,169,97,0.6)]"
      />
    </div>
  );
}
