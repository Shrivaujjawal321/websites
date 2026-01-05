"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface AnimatedGridPatternProps {
  width?: number;
  height?: number;
  numSquares?: number;
  maxOpacity?: number;
  duration?: number;
  repeatDelay?: number;
  className?: string;
}

export const AnimatedGridPattern = ({
  width = 40,
  height = 40,
  numSquares = 50,
  maxOpacity = 0.5,
  duration = 4,
  repeatDelay = 0.5,
  className,
}: AnimatedGridPatternProps) => {
  const gridSize = Math.ceil(Math.sqrt(numSquares));

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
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
      </svg>

      {Array.from({ length: numSquares }).map((_, i) => {
        const row = Math.floor(i / gridSize);
        const col = i % gridSize;

        return (
          <motion.div
            key={i}
            className="absolute bg-crimson/30"
            style={{
              width: `${width}px`,
              height: `${height}px`,
              left: `${(col * 100) / gridSize}%`,
              top: `${(row * 100) / gridSize}%`,
            }}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, maxOpacity, 0],
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              repeatDelay: repeatDelay,
              delay: Math.random() * 5,
            }}
          />
        );
      })}
    </div>
  );
};
