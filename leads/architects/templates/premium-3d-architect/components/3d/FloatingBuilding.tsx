"use client";

import dynamic from 'next/dynamic';

const Scene = dynamic(
  () => import('./Scene').then((mod) => mod.Scene),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-[#0a0a0a]">
        <div className="w-20 h-20 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
      </div>
    ),
  }
);

export function FloatingBuilding() {
  return (
    <div className="absolute inset-0 z-10">
      <Scene />
    </div>
  );
}
