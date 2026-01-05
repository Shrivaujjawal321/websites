"use client";

import { useEffect, useRef } from 'react';

export function HeroParallax() {
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const layer3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layers = [
      { ref: layer1Ref, speed: 0.2 },
      { ref: layer2Ref, speed: 0.4 },
      { ref: layer3Ref, speed: 0.6 },
    ];

    const handleScroll = () => {
      const scrollY = window.scrollY;

      layers.forEach(({ ref, speed }) => {
        if (ref.current) {
          const translateY = scrollY * speed;
          const opacity = Math.max(0, 1 - scrollY / 800);
          ref.current.style.transform = `translateY(${translateY}px)`;
          ref.current.style.opacity = `${opacity}`;
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Background gradient layer (slowest) */}
      <div
        ref={layer1Ref}
        className="absolute inset-0 bg-gradient-to-b from-raisin-dark via-raisin-black to-raisin-dark"
      />

      {/* Grid pattern layer (medium) */}
      <div
        ref={layer2Ref}
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(201,169,97,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201,169,97,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Gold accent lines layer (fastest) */}
      <div ref={layer3Ref} className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-1/3 h-[1px] bg-gradient-to-r from-gold/50 to-transparent" />
        <div className="absolute top-1/2 right-0 w-1/4 h-[1px] bg-gradient-to-l from-gold/50 to-transparent" />
        <div className="absolute bottom-1/3 left-1/4 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute top-2/3 left-0 w-1/5 h-[1px] bg-gradient-to-r from-gold/40 to-transparent" />
        <div className="absolute top-1/3 right-0 w-1/6 h-[1px] bg-gradient-to-l from-gold/40 to-transparent" />
      </div>

      {/* Radial gold glow */}
      <div className="absolute inset-0 bg-radial-gold opacity-40" />
    </div>
  );
}
