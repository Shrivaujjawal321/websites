"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface AnimatedGridProps {
  className?: string;
  gridClassName?: string;
  dotClassName?: string;
  maxOpacity?: number;
  duration?: number;
  repeatDelay?: number;
}

export const AnimatedGrid = ({
  className,
  gridClassName,
  dotClassName,
  maxOpacity = 0.3,
  duration = 2,
  repeatDelay = 0.5,
}: AnimatedGridProps) => {
  const cols = 40;
  const rows = 40;

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full",
        className
      )}
    >
      <div className={cn("h-full w-full", gridClassName)}>
        <div className="grid h-full w-full"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: cols * rows }).map((_, i) => {
            const delay = Math.random() * 2;

            return (
              <motion.div
                key={i}
                className={cn(
                  "border-rust-200/20 border-r border-b",
                  dotClassName
                )}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, maxOpacity, 0] }}
                transition={{
                  duration,
                  repeat: Infinity,
                  delay,
                  repeatDelay,
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
