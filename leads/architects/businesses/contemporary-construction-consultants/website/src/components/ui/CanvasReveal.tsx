'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface CanvasRevealProps {
  children: React.ReactNode;
  className?: string;
  revealFrom?: 'left' | 'right' | 'top' | 'bottom';
}

export default function CanvasReveal({
  children,
  className = '',
  revealFrom = 'left',
}: CanvasRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    setCanvasSize({
      width: ref.current.offsetWidth,
      height: ref.current.offsetHeight,
    });

    const handleResize = () => {
      if (ref.current) {
        setCanvasSize({
          width: ref.current.offsetWidth,
          height: ref.current.offsetHeight,
        });
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isInView || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvasSize.width;
    canvas.height = canvasSize.height;

    let progress = 0;
    const duration = 1200; // ms
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      progress = Math.min(elapsed / duration, 1);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Create gradient overlay that reveals content
      const gradient = ctx.createLinearGradient(
        revealFrom === 'left' ? 0 : revealFrom === 'right' ? canvas.width : canvas.width / 2,
        revealFrom === 'top' ? 0 : revealFrom === 'bottom' ? canvas.height : canvas.height / 2,
        revealFrom === 'left' ? canvas.width : revealFrom === 'right' ? 0 : canvas.width / 2,
        revealFrom === 'top' ? canvas.height : revealFrom === 'bottom' ? 0 : canvas.height / 2
      );

      gradient.addColorStop(0, `rgba(0, 71, 255, ${0.9 * (1 - progress)})`);
      gradient.addColorStop(0.5, `rgba(0, 229, 255, ${0.5 * (1 - progress)})`);
      gradient.addColorStop(1, `rgba(26, 26, 255, ${0.9 * (1 - progress)})`);

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Add electric particles
      const particleCount = 20;
      for (let i = 0; i < particleCount; i++) {
        const particleProgress = (progress + i / particleCount) % 1;
        const x =
          revealFrom === 'left'
            ? canvas.width * particleProgress
            : revealFrom === 'right'
            ? canvas.width * (1 - particleProgress)
            : canvas.width * (0.5 + Math.sin(particleProgress * Math.PI * 2) * 0.5);
        const y =
          revealFrom === 'top'
            ? canvas.height * particleProgress
            : revealFrom === 'bottom'
            ? canvas.height * (1 - particleProgress)
            : canvas.height * (0.5 + Math.cos(particleProgress * Math.PI * 2) * 0.5);

        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 229, 255, ${(1 - particleProgress) * 0.8})`;
        ctx.fill();
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }, [isInView, canvasSize, revealFrom]);

  const clipPathVariants = {
    left: {
      hidden: { clipPath: 'inset(0 100% 0 0)' },
      visible: { clipPath: 'inset(0 0 0 0)' },
    },
    right: {
      hidden: { clipPath: 'inset(0 0 0 100%)' },
      visible: { clipPath: 'inset(0 0 0 0)' },
    },
    top: {
      hidden: { clipPath: 'inset(0 0 100% 0)' },
      visible: { clipPath: 'inset(0 0 0 0)' },
    },
    bottom: {
      hidden: { clipPath: 'inset(100% 0 0 0)' },
      visible: { clipPath: 'inset(0 0 0 0)' },
    },
  };

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={clipPathVariants[revealFrom]}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}
