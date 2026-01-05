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
  colors?: string[];
}

export function AnimatedGridPattern({
  width = 40,
  height = 40,
  numSquares = 50,
  maxOpacity = 0.3,
  duration = 4,
  repeatDelay = 0.5,
  className,
  colors = ["#6b5b95", "#9370db", "#af9fc3"],
}: AnimatedGridPatternProps) {
  const getRandomColor = () => colors[Math.floor(Math.random() * colors.length)];

  return (
    <svg
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full",
        className
      )}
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
            stroke="rgba(107, 91, 149, 0.1)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      <svg className="overflow-visible">
        {Array.from({ length: numSquares }).map((_, i) => (
          <motion.rect
            key={i}
            x={Math.random() * 100 + "%"}
            y={Math.random() * 100 + "%"}
            width={width}
            height={height}
            fill={getRandomColor()}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, maxOpacity, 0],
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              repeatDelay: repeatDelay,
              delay: Math.random() * duration,
            }}
          />
        ))}
      </svg>
    </svg>
  );
}
