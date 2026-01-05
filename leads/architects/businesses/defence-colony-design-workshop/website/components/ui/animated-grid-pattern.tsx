"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedGridPatternProps {
  width?: number;
  height?: number;
  numSquares?: number;
  maxOpacity?: number;
  duration?: number;
  className?: string;
}

export function AnimatedGridPattern({
  width = 40,
  height = 40,
  numSquares = 50,
  maxOpacity = 0.3,
  duration = 4,
  className,
}: AnimatedGridPatternProps) {
  const squares = Array.from({ length: numSquares }, (_, i) => ({
    id: i,
    x: Math.floor(Math.random() * 100),
    y: Math.floor(Math.random() * 100),
  }));

  return (
    <svg
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full",
        className
      )}
      width="100%"
      height="100%"
    >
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
            strokeWidth="0.5"
            opacity="0.1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      {squares.map((square) => (
        <motion.rect
          key={square.id}
          x={`${square.x}%`}
          y={`${square.y}%`}
          width={width}
          height={height}
          fill="currentColor"
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, maxOpacity, 0],
          }}
          transition={{
            duration: duration,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}
