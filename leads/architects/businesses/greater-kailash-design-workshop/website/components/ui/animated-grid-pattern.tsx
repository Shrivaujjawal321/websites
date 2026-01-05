"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface AnimatedGridPatternProps {
  width?: number;
  height?: number;
  numSquares?: number;
  maxOpacity?: number;
  duration?: number;
  repeatDelay?: number;
  className?: string;
}

export function AnimatedGridPattern({
  width = 40,
  height = 40,
  numSquares = 50,
  maxOpacity = 0.5,
  duration = 4,
  repeatDelay = 0.5,
  className,
}: AnimatedGridPatternProps) {
  const [squares, setSquares] = useState<Array<{ id: number; pos: [number, number] }>>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const columns = Math.floor(container.clientWidth / width);
    const rows = Math.floor(container.clientHeight / height);

    const generateSquares = () => {
      return Array.from({ length: numSquares }, (_, i) => ({
        id: i,
        pos: [
          Math.floor(Math.random() * columns),
          Math.floor(Math.random() * rows),
        ] as [number, number],
      }));
    };

    setSquares(generateSquares());

    const interval = setInterval(() => {
      setSquares(generateSquares());
    }, (duration + repeatDelay) * 1000);

    return () => clearInterval(interval);
  }, [width, height, numSquares, duration, repeatDelay]);

  return (
    <div
      ref={containerRef}
      className={cn("absolute inset-0 overflow-hidden", className)}
    >
      <svg className="absolute inset-0 h-full w-full">
        <defs>
          <pattern
            id="grid-pattern"
            width={width}
            height={height}
            patternUnits="userSpaceOnUse"
          >
            <path
              d={`M ${width} 0 L 0 0 0 ${height}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-ochre-500/20"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      </svg>
      <div className="absolute inset-0">
        {squares.map(({ id, pos: [x, y] }) => (
          <div
            key={id}
            className="absolute animate-pulse"
            style={{
              left: `${x * width}px`,
              top: `${y * height}px`,
              width: `${width}px`,
              height: `${height}px`,
              backgroundColor: `rgba(255, 219, 88, ${maxOpacity})`,
              animationDuration: `${duration}s`,
              animationDelay: `${Math.random() * repeatDelay}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
