"use client";

import { useEffect, useRef } from 'react';

interface FloatingElementsProps {
  count?: number;
  className?: string;
}

export function FloatingElements({ count = 6, className = '' }: FloatingElementsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.querySelectorAll('.floating-shape');

    elements.forEach((el, i) => {
      const element = el as HTMLElement;
      const duration = 3 + Math.random() * 4;
      const delay = i * 0.5;

      element.style.animation = `
        float-y ${duration}s ease-in-out ${delay}s infinite,
        float-rotate ${duration * 1.5}s linear ${delay}s infinite
      `;
    });
  }, []);

  const shapes = Array.from({ length: count }, (_, i) => ({
    id: i,
    size: 20 + Math.random() * 40,
    left: Math.random() * 100,
    top: Math.random() * 100,
    type: ['square', 'circle', 'triangle'][Math.floor(Math.random() * 3)],
    opacity: 0.1 + Math.random() * 0.15,
  }));

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <style jsx>{`
        @keyframes float-y {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(5deg); }
        }
        @keyframes float-rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>

      {shapes.map((shape) => (
        <div
          key={shape.id}
          className="floating-shape absolute"
          style={{
            left: `${shape.left}%`,
            top: `${shape.top}%`,
            width: shape.size,
            height: shape.size,
            opacity: shape.opacity,
          }}
        >
          {shape.type === 'square' && (
            <div className="w-full h-full border border-gold rotate-45" />
          )}
          {shape.type === 'circle' && (
            <div className="w-full h-full border border-gold rounded-full" />
          )}
          {shape.type === 'triangle' && (
            <div
              className="w-0 h-0"
              style={{
                borderLeft: `${shape.size / 2}px solid transparent`,
                borderRight: `${shape.size / 2}px solid transparent`,
                borderBottom: `${shape.size}px solid rgba(201, 169, 97, 0.3)`,
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
