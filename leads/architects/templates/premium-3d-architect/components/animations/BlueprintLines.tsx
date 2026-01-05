"use client";

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface BlueprintLinesProps {
  className?: string;
}

export function BlueprintLines({ className }: BlueprintLinesProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathsRef = useRef<SVGPathElement[]>([]);

  useEffect(() => {
    if (!svgRef.current) return;

    const paths = svgRef.current.querySelectorAll('path');
    pathsRef.current = Array.from(paths);

    paths.forEach((path) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
    });

    const handleScroll = () => {
      if (!svgRef.current) return;

      const rect = svgRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top < windowHeight * 0.7 && rect.bottom > 0) {
        pathsRef.current.forEach((path, index) => {
          const length = path.getTotalLength();
          const delay = index * 100;

          setTimeout(() => {
            path.style.transition = 'stroke-dashoffset 1.5s ease-out';
            path.style.strokeDashoffset = '0';
          }, delay);
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <svg
      ref={svgRef}
      className={cn(
        'absolute inset-0 w-full h-full pointer-events-none opacity-20',
        className
      )}
      viewBox="0 0 1000 1000"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Horizontal grid lines */}
      <path d="M0,200 H1000" stroke="#C9A961" strokeWidth="0.5" fill="none" />
      <path d="M0,400 H1000" stroke="#C9A961" strokeWidth="0.5" fill="none" />
      <path d="M0,600 H1000" stroke="#C9A961" strokeWidth="0.5" fill="none" />
      <path d="M0,800 H1000" stroke="#C9A961" strokeWidth="0.5" fill="none" />

      {/* Vertical grid lines */}
      <path d="M200,0 V1000" stroke="#C9A961" strokeWidth="0.5" fill="none" />
      <path d="M400,0 V1000" stroke="#C9A961" strokeWidth="0.5" fill="none" />
      <path d="M600,0 V1000" stroke="#C9A961" strokeWidth="0.5" fill="none" />
      <path d="M800,0 V1000" stroke="#C9A961" strokeWidth="0.5" fill="none" />

      {/* Diagonal accent lines */}
      <path d="M0,0 L400,400" stroke="#C9A961" strokeWidth="1" fill="none" />
      <path d="M1000,0 L600,400" stroke="#C9A961" strokeWidth="1" fill="none" />
      <path d="M0,1000 L400,600" stroke="#C9A961" strokeWidth="1" fill="none" />
      <path d="M1000,1000 L600,600" stroke="#C9A961" strokeWidth="1" fill="none" />
    </svg>
  );
}
