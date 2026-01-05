"use client";

import React from "react";
import { motion } from "framer-motion";

interface PulseBeamsProps {
  className?: string;
  beamCount?: number;
  color?: string;
}

export function PulseBeams({
  className = "",
  beamCount = 5,
  color = "#ff4d67",
}: PulseBeamsProps) {
  const beams = Array.from({ length: beamCount }, (_, i) => i);

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {beams.map((index) => (
        <motion.div
          key={index}
          className="absolute h-px w-full"
          style={{
            top: `${(index + 1) * (100 / (beamCount + 1))}%`,
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          }}
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{
            duration: 8,
            delay: index * 1.6,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
      {beams.map((index) => (
        <motion.div
          key={`v-${index}`}
          className="absolute w-px h-full"
          style={{
            left: `${(index + 1) * (100 / (beamCount + 1))}%`,
            background: `linear-gradient(180deg, transparent, ${color}, transparent)`,
          }}
          initial={{ y: "-100%" }}
          animate={{ y: "100%" }}
          transition={{
            duration: 8,
            delay: index * 1.6 + 0.8,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
