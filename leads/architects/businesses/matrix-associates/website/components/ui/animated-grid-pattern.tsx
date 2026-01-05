"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface AnimatedGridPatternProps {
  width?: number;
  height?: number;
  className?: string;
  numSquares?: number;
  maxOpacity?: number;
  duration?: number;
  repeatDelay?: number;
}

export function AnimatedGridPattern({
  width = 40,
  height = 40,
  className,
  numSquares = 50,
  maxOpacity = 0.5,
  duration = 4,
  repeatDelay = 0.5,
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
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="animated-grid-pattern"
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x="0"
          y="0"
        >
          <path
            d={`M.5 ${height}V.5H${width}`}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.1"
          />
        </pattern>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill="url(#animated-grid-pattern)"
        strokeWidth={0}
      />
      {squares.map(({ id, x, y }) => (
        <motion.rect
          key={id}
          width={width}
          height={height}
          x={`${x}%`}
          y={`${y}%`}
          fill="currentColor"
          strokeWidth={0}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, maxOpacity, 0],
          }}
          transition={{
            duration,
            repeat: Infinity,
            repeatDelay,
            delay: Math.random() * duration,
          }}
        />
      ))}
    </svg>
  );
}
