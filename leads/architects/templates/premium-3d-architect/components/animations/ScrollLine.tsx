"use client";

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface ScrollLineProps {
  className?: string;
  direction?: 'horizontal' | 'vertical' | 'diagonal';
  color?: string;
  thickness?: number;
}

export function ScrollLine({
  className = '',
  direction = 'horizontal',
  color = '#C9A961',
  thickness = 2,
}: ScrollLineProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const containerRef = useRef<SVGSVGElement>(null);

  const getPath = () => {
    switch (direction) {
      case 'horizontal':
        return 'M0,50 L100,50';
      case 'vertical':
        return 'M50,0 L50,100';
      case 'diagonal':
        return 'M0,100 L100,0';
      default:
        return 'M0,50 L100,50';
    }
  };

  useEffect(() => {
    if (!pathRef.current || !containerRef.current) return;

    const path = pathRef.current;
    const container = containerRef.current;
    const length = path.getTotalLength();

    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const startTrigger = windowHeight * 0.8;
      const endTrigger = windowHeight * 0.2;

      if (rect.top < startTrigger && rect.bottom > endTrigger) {
        const progress = Math.min(
          1,
          Math.max(0, (startTrigger - rect.top) / (startTrigger - endTrigger))
        );
        path.style.strokeDashoffset = `${length * (1 - progress)}`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <svg
      ref={containerRef}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={cn('pointer-events-none', className)}
    >
      <path
        ref={pathRef}
        d={getPath()}
        fill="none"
        stroke={color}
        strokeWidth={thickness}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.1s ease-out' }}
      />
    </svg>
  );
}
