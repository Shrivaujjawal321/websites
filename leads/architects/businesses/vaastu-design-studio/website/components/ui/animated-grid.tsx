"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedGridProps {
  className?: string;
  pattern?: "dots" | "lines" | "squares";
}

export const AnimatedGrid = ({
  className,
  pattern = "dots"
}: AnimatedGridProps) => {
  const gridSize = 20;
  const items = Array.from({ length: gridSize * gridSize });

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <div className="grid grid-cols-20 gap-0 w-full h-full opacity-30">
        {items.map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: (i % gridSize) * 0.05 + Math.floor(i / gridSize) * 0.05,
            }}
            className={cn(
              "w-full h-full",
              pattern === "dots" && "bg-mulberry-500 rounded-full",
              pattern === "lines" && "border-r border-b border-mulberry-500",
              pattern === "squares" && "bg-mulberry-500/20 border border-mulberry-500"
            )}
          />
        ))}
      </div>
    </div>
  );
};

// Gradient mesh background
export const GradientMesh = ({ className }: { className?: string }) => {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <div className="absolute inset-0 bg-gradient-to-br from-mulberry-50 via-white to-mulberry-100" />
      <motion.div
        initial={{ opacity: 0.3 }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-mulberry-200/40 via-transparent to-mulberry-400/40"
      />
      <motion.div
        initial={{ opacity: 0.3 }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
          scale: [1.05, 1, 1.05],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-mulberry-300/40 via-transparent to-mulberry-200/40"
      />
    </div>
  );
};
