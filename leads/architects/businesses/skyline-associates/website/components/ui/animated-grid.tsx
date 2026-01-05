"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface AnimatedGridProps {
  className?: string;
  gridColor?: string;
  dotColor?: string;
  cellSize?: number;
}

export const AnimatedGrid = ({
  className,
  gridColor = "rgba(90, 79, 207, 0.2)",
  dotColor = "rgba(90, 79, 207, 0.5)",
  cellSize = 50,
}: AnimatedGridProps) => {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid-pattern"
            width={cellSize}
            height={cellSize}
            patternUnits="userSpaceOnUse"
          >
            <path
              d={`M ${cellSize} 0 L 0 0 0 ${cellSize}`}
              fill="none"
              stroke={gridColor}
              strokeWidth="1"
            />
            <circle cx="0" cy="0" r="2" fill={dotColor}>
              <animate
                attributeName="opacity"
                values="0.3;0.8;0.3"
                dur="4s"
                repeatCount="indefinite"
              />
            </circle>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white dark:to-black" />
    </div>
  );
};

export const AnimatedGridPattern = ({
  className,
  ...props
}: AnimatedGridProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className={cn("pointer-events-none", className)}
    >
      <AnimatedGrid {...props} />
    </motion.div>
  );
};
