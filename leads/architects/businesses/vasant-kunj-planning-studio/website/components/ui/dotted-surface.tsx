"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface DottedSurfaceProps {
  className?: string;
  dotSize?: number;
  dotColor?: string;
  backgroundColor?: string;
  gap?: number;
}

export const DottedSurface: React.FC<DottedSurfaceProps> = ({
  className,
  dotSize = 1,
  dotColor = "rgba(157, 193, 131, 0.3)",
  backgroundColor = "transparent",
  gap = 20,
}) => {
  return (
    <div
      className={cn("absolute inset-0 overflow-hidden", className)}
      style={{ backgroundColor }}
    >
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="dotted-pattern"
            x="0"
            y="0"
            width={gap}
            height={gap}
            patternUnits="userSpaceOnUse"
          >
            <motion.circle
              cx={gap / 2}
              cy={gap / 2}
              r={dotSize}
              fill={dotColor}
              initial={{ opacity: 0.3 }}
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dotted-pattern)" />
      </svg>
    </div>
  );
};
