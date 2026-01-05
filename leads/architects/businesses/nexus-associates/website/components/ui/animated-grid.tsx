"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedGridProps {
  className?: string;
  gridSize?: number;
  lineColor?: string;
  dotColor?: string;
}

export const AnimatedGrid = ({
  className,
  gridSize = 40,
  lineColor = "rgba(106, 123, 162, 0.2)",
  dotColor = "rgba(106, 123, 162, 0.4)",
}: AnimatedGridProps) => {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <svg className="w-full h-full">
        <defs>
          <pattern
            id="grid"
            width={gridSize}
            height={gridSize}
            patternUnits="userSpaceOnUse"
          >
            <path
              d={`M ${gridSize} 0 L 0 0 0 ${gridSize}`}
              fill="none"
              stroke={lineColor}
              strokeWidth="1"
            />
            <motion.circle
              cx="0"
              cy="0"
              r="2"
              fill={dotColor}
              initial={{ opacity: 0.3, scale: 0.8 }}
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
};
