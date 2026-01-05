"use client";

import { useEffect, useRef, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade';
}

export function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: RevealOnScrollProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    const element = elementRef.current;

    const getInitialTransform = () => {
      switch (direction) {
        case 'up':
          return 'translateY(60px)';
        case 'down':
          return 'translateY(-60px)';
        case 'left':
          return 'translateX(60px)';
        case 'right':
          return 'translateX(-60px)';
        case 'fade':
        default:
          return 'translateY(0)';
      }
    };

    element.style.opacity = '0';
    element.style.transform = getInitialTransform();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              element.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
              element.style.opacity = '1';
              element.style.transform = 'translateY(0) translateX(0)';
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [delay, direction]);

  return (
    <div ref={elementRef} className={cn(className)}>
      {children}
    </div>
  );
}
