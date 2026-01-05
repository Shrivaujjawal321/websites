"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export const AnimatedGrid = ({
  className,
  size = 40,
  duration = 60,
}: {
  className?: string;
  size?: number;
  duration?: number;
}) => {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <div className="absolute inset-0 opacity-30">
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgb(53, 94, 59) 1px, transparent 1px),
              linear-gradient(to bottom, rgb(53, 94, 59) 1px, transparent 1px)
            `,
            backgroundSize: `${size}px ${size}px`,
          }}
          animate={{
            backgroundPosition: ["0px 0px", `${size}px ${size}px`],
          }}
          transition={{
            duration: duration,
            ease: "linear",
            repeat: Infinity,
          }}
        />
      </div>
    </div>
  );
};

export const GridPattern = ({
  width = 40,
  height = 40,
  x = 0,
  y = 0,
  strokeDasharray = 0,
  className,
  ...props
}: {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  strokeDasharray?: number;
  className?: string;
  [key: string]: any;
}) => {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full fill-hunter-200/20 stroke-hunter-600/30",
        className
      )}
      {...props}
    >
      <defs>
        <pattern
          id="grid-pattern"
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path
            d={`M.5 ${height}V.5H${width}`}
            fill="none"
            strokeDasharray={strokeDasharray}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid-pattern)" />
    </svg>
  );
};
