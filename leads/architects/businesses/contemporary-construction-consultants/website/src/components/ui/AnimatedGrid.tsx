'use client';

import React, { useEffect, useRef } from 'react';

interface AnimatedGridProps {
  className?: string;
  gridSize?: number;
  pulseSpeed?: number;
}

export default function AnimatedGrid({
  className = '',
  gridSize = 40,
  pulseSpeed = 4,
}: AnimatedGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let animationFrame: number;
    let time = 0;

    const animate = () => {
      time += 0.01;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cols = Math.ceil(canvas.width / gridSize);
      const rows = Math.ceil(canvas.height / gridSize);

      // Draw grid lines
      ctx.strokeStyle = 'rgba(0, 71, 255, 0.15)';
      ctx.lineWidth = 1;

      // Vertical lines
      for (let i = 0; i <= cols; i++) {
        const x = i * gridSize;
        const pulse = Math.sin(time * pulseSpeed + i * 0.3) * 0.3 + 0.7;
        ctx.globalAlpha = pulse * 0.3;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let i = 0; i <= rows; i++) {
        const y = i * gridSize;
        const pulse = Math.sin(time * pulseSpeed + i * 0.3) * 0.3 + 0.7;
        ctx.globalAlpha = pulse * 0.3;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw intersection points
      ctx.fillStyle = '#0047FF';
      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = i * gridSize;
          const y = j * gridSize;
          const pulse = Math.sin(time * pulseSpeed + i * 0.3 + j * 0.3) * 0.5 + 0.5;
          ctx.globalAlpha = pulse * 0.6;
          ctx.beginPath();
          ctx.arc(x, y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrame);
    };
  }, [gridSize, pulseSpeed]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ width: '100%', height: '100%' }}
    />
  );
}
