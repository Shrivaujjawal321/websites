"use client";

import { motion } from "framer-motion";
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
  const getRandomInt = (min: number, max: number) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  const generateSquares = () => {
    return Array.from({ length: numSquares }, (_, i) => ({
      id: i,
      x: getRandomInt(0, 100),
      y: getRandomInt(0, 100),
      delay: Math.random() * duration,
    }));
  };

  const squares = generateSquares();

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
          id="grid-pattern"
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x="0"
          y="0"
        >
          <path
            d={`M ${width} 0 L 0 0 0 ${height}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="text-rose-primary/10"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      <svg className="overflow-visible">
        {squares.map(({ id, x, y, delay }) => (
          <motion.rect
            key={id}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, maxOpacity, 0],
            }}
            transition={{
              duration,
              repeat: Infinity,
              delay,
              repeatDelay,
              ease: "easeInOut",
            }}
            x={`${x}%`}
            y={`${y}%`}
            width={width}
            height={height}
            fill="currentColor"
            className="text-rose-dusty"
            strokeWidth="0"
          />
        ))}
      </svg>
    </svg>
  );
}
