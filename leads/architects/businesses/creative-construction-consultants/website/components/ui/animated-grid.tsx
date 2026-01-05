"use client";

import React from "react";
import { motion } from "framer-motion";

interface AnimatedGridProps {
  className?: string;
  gridSize?: number;
  dotSize?: number;
  color?: string;
}

export function AnimatedGrid({
  className = "",
  gridSize = 40,
  dotSize = 2,
  color = "#ff4d67",
}: AnimatedGridProps) {
  const rows = 20;
  const cols = 20;
  const dots = [];

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      dots.push({ row: i, col: j, key: `${i}-${j}` });
    }
  }

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle, ${color}20 ${dotSize}px, transparent ${dotSize}px)`,
          backgroundSize: `${gridSize}px ${gridSize}px`,
        }}
      >
        {dots.map((dot, index) => (
          <motion.div
            key={dot.key}
            className="absolute rounded-full"
            style={{
              width: `${dotSize}px`,
              height: `${dotSize}px`,
              backgroundColor: color,
              left: `${dot.col * gridSize}px`,
              top: `${dot.row * gridSize}px`,
            }}
            initial={{ opacity: 0.1 }}
            animate={{
              opacity: [0.1, 0.5, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3,
              delay: index * 0.01,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-charcoal-950/50 to-charcoal-950" />
    </div>
  );
}
