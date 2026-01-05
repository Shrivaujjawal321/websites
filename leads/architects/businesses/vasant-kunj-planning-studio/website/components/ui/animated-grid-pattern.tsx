"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedGridPatternProps {
  className?: string;
  strokeColor?: string;
  cellSize?: number;
  duration?: number;
}

export function AnimatedGridPattern({
  className,
  strokeColor = "rgba(157, 193, 131, 0.2)",
  cellSize = 50,
  duration = 20,
}: AnimatedGridPatternProps) {
  const numCols = Math.ceil(100 / (cellSize / 10));
  const numRows = Math.ceil(100 / (cellSize / 10));

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <svg
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="grid"
            width={cellSize}
            height={cellSize}
            patternUnits="userSpaceOnUse"
          >
            <motion.path
              d={`M ${cellSize} 0 L 0 0 0 ${cellSize}`}
              fill="none"
              stroke={strokeColor}
              strokeWidth="0.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 1, 0],
                opacity: [0, 0.5, 0.5, 0],
              }}
              transition={{
                duration: duration,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#grid)" />
      </svg>
    </div>
  );
}
