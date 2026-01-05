"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface AnimatedGridProps {
  className?: string;
  pattern?: "dots" | "grid" | "lines";
  size?: number;
  color?: string;
}

export const AnimatedGrid = ({
  className,
  pattern = "dots",
  size = 40,
  color = "rgba(145, 95, 109, 0.3)",
}: AnimatedGridProps) => {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {pattern === "dots" && (
          <svg className="w-full h-full">
            <defs>
              <pattern
                id="dot-pattern"
                x="0"
                y="0"
                width={size}
                height={size}
                patternUnits="userSpaceOnUse"
              >
                <motion.circle
                  cx={size / 2}
                  cy={size / 2}
                  r="1.5"
                  fill={color}
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                  }}
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dot-pattern)" />
          </svg>
        )}

        {pattern === "grid" && (
          <svg className="w-full h-full">
            <defs>
              <pattern
                id="grid-pattern"
                x="0"
                y="0"
                width={size}
                height={size}
                patternUnits="userSpaceOnUse"
              >
                <path
                  d={`M ${size} 0 L 0 0 0 ${size}`}
                  fill="none"
                  stroke={color}
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
          </svg>
        )}

        {pattern === "lines" && (
          <svg className="w-full h-full">
            <defs>
              <pattern
                id="line-pattern"
                x="0"
                y="0"
                width={size}
                height={size}
                patternUnits="userSpaceOnUse"
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2={size}
                  stroke={color}
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#line-pattern)" />
          </svg>
        )}
      </motion.div>
    </div>
  );
};
