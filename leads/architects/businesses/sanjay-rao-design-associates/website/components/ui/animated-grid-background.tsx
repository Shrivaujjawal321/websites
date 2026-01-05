"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export const AnimatedGridBackground = ({
  className,
  dotClassName,
  containerClassName,
}: {
  className?: string;
  dotClassName?: string;
  containerClassName?: string;
}) => {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", containerClassName)}>
      <div className={cn("h-full w-full", className)}>
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <motion.div
          className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-background"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
      </div>
    </div>
  );
};

export const GridPattern = ({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  squares = [
    [0, 1],
    [1, 3],
    [2, 0],
    [3, 2],
    [4, 4],
  ],
  className,
  ...props
}: {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  squares?: number[][];
  className?: string;
  [key: string]: any;
}) => {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full fill-gray-200/50 stroke-gray-200/50",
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
          <path d={`M.5 ${height}V.5H${width}`} fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill="url(#grid-pattern)" />
      <svg x={x} y={y} className="overflow-visible">
        {squares.map(([squareX, squareY], index) => (
          <motion.rect
            key={`${squareX}-${squareY}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
              repeat: Infinity,
              repeatDelay: 5,
            }}
            strokeWidth="1"
            width={width - 1}
            height={height - 1}
            x={squareX * width + 1}
            y={squareY * height + 1}
            className="fill-primary/20 stroke-primary/40"
          />
        ))}
      </svg>
    </svg>
  );
};
