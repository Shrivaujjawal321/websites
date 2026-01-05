"use client";

import { ReactNode, useMemo } from 'react';

interface BookPageProps {
  children: ReactNode;
  pageIndex: number;
  currentPage: number;
  flipProgress: number;
  totalPages: number;
  className?: string;
}

export function BookPage({
  children,
  pageIndex,
  currentPage,
  flipProgress,
  totalPages,
  className = '',
}: BookPageProps) {
  // Calculate the state for this page with unique modern effects
  const pageState = useMemo(() => {
    // Pages before current - already transitioned out
    if (pageIndex < currentPage) {
      return {
        transform: 'scale(0.8) translateX(-100%)',
        opacity: 0,
        zIndex: totalPages - pageIndex,
        clipPath: 'circle(0% at 0% 50%)',
        filter: 'blur(10px)',
        isVisible: false,
      };
    }

    // Current page - transitioning out
    if (pageIndex === currentPage) {
      // Multiple unique effects based on flip progress
      const progress = flipProgress;

      // Morph circle reveal effect - shrinks from full to corner
      const clipRadius = 150 - (progress * 150);
      const clipX = 50 + (progress * 50); // Move clip origin to right
      const clipY = 50 - (progress * 50); // Move clip origin to top

      // 3D rotation with perspective
      const rotateY = progress * 25;
      const rotateX = progress * -5;
      const translateX = progress * -30;
      const translateZ = progress * -200;
      const scale = 1 - (progress * 0.15);

      // Blur and brightness effects
      const blur = progress * 3;
      const brightness = 1 - (progress * 0.3);

      return {
        transform: `perspective(2000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateX(${translateX}%) translateZ(${translateZ}px) scale(${scale})`,
        opacity: 1 - (progress * 0.3),
        zIndex: totalPages - pageIndex + 20,
        clipPath: `circle(${clipRadius}% at ${clipX}% ${clipY}%)`,
        filter: `blur(${blur}px) brightness(${brightness})`,
        isVisible: true,
      };
    }

    // Next page - transitioning in
    if (pageIndex === currentPage + 1) {
      const progress = flipProgress;

      // Reverse morph - grows from corner
      const clipRadius = progress * 150;
      const clipX = 100 - (progress * 50);
      const clipY = progress * 50;

      // 3D entrance
      const rotateY = (1 - progress) * -25;
      const translateX = (1 - progress) * 30;
      const translateZ = (1 - progress) * -300;
      const scale = 0.85 + (progress * 0.15);

      return {
        transform: `perspective(2000px) rotateY(${rotateY}deg) translateX(${translateX}%) translateZ(${translateZ}px) scale(${scale})`,
        opacity: progress,
        zIndex: totalPages - pageIndex + 10,
        clipPath: `circle(${clipRadius}% at ${clipX}% ${clipY}%)`,
        filter: `blur(${(1 - progress) * 5}px)`,
        isVisible: progress > 0.05,
      };
    }

    // Future pages - hidden
    return {
      transform: 'scale(0.8) translateX(50%)',
      opacity: 0,
      zIndex: totalPages - pageIndex,
      clipPath: 'circle(0% at 100% 0%)',
      filter: 'blur(10px)',
      isVisible: false,
    };
  }, [pageIndex, currentPage, flipProgress, totalPages]);

  if (!pageState.isVisible && pageIndex > currentPage + 1) {
    return null;
  }

  return (
    <div
      className={`modern-page ${className}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        transform: pageState.transform,
        opacity: pageState.opacity,
        zIndex: pageState.zIndex,
        clipPath: pageState.clipPath,
        filter: pageState.filter,
        transition: 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        willChange: 'transform, opacity, clip-path, filter',
        transformStyle: 'preserve-3d',
        backfaceVisibility: 'hidden',
      }}
    >
      {/* Page content */}
      <div
        className="page-content-wrapper"
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
        }}
      >
        {children}

        {/* Gradient overlay during transition */}
        <div
          className="transition-overlay"
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(${135 + flipProgress * 45}deg,
              transparent 0%,
              rgba(201, 169, 97, ${flipProgress * 0.1}) 50%,
              rgba(0, 0, 0, ${flipProgress * 0.3}) 100%)`,
            pointerEvents: 'none',
            opacity: pageIndex === currentPage ? 1 : 0,
          }}
        />

        {/* Animated edge glow */}
        <div
          className="edge-glow"
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '4px',
            height: '100%',
            background: `linear-gradient(180deg,
              transparent 0%,
              rgba(201, 169, 97, ${0.3 + flipProgress * 0.4}) 30%,
              rgba(201, 169, 97, ${0.5 + flipProgress * 0.5}) 50%,
              rgba(201, 169, 97, ${0.3 + flipProgress * 0.4}) 70%,
              transparent 100%)`,
            boxShadow: `0 0 ${20 + flipProgress * 30}px rgba(201, 169, 97, ${0.3 + flipProgress * 0.3})`,
            pointerEvents: 'none',
            opacity: pageIndex === currentPage ? 1 : 0,
          }}
        />

        {/* Corner accent */}
        <div
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            width: `${30 + flipProgress * 20}px`,
            height: `${30 + flipProgress * 20}px`,
            borderTop: '2px solid rgba(201, 169, 97, 0.5)',
            borderRight: '2px solid rgba(201, 169, 97, 0.5)',
            opacity: pageIndex === currentPage ? flipProgress : 0,
            transition: 'opacity 0.3s ease',
            pointerEvents: 'none',
          }}
        />

        {/* Bottom corner accent */}
        <div
          style={{
            position: 'absolute',
            bottom: '20px',
            left: '20px',
            width: `${30 + flipProgress * 20}px`,
            height: `${30 + flipProgress * 20}px`,
            borderBottom: '2px solid rgba(201, 169, 97, 0.5)',
            borderLeft: '2px solid rgba(201, 169, 97, 0.5)',
            opacity: pageIndex === currentPage ? flipProgress : 0,
            transition: 'opacity 0.3s ease',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Particle effects during transition */}
      {pageIndex === currentPage && flipProgress > 0.1 && (
        <div className="transition-particles" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: '4px',
                height: '4px',
                background: 'rgba(201, 169, 97, 0.8)',
                borderRadius: '50%',
                top: `${20 + i * 10}%`,
                right: `${5 + (i % 3) * 3}%`,
                opacity: flipProgress,
                transform: `translateY(${flipProgress * -50 * (i + 1)}px) translateX(${flipProgress * 30}px)`,
                transition: 'transform 0.5s ease-out, opacity 0.3s ease',
                boxShadow: '0 0 10px rgba(201, 169, 97, 0.5)',
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
